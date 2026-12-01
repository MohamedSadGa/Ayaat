import argparse
from html import escape as escape_html
import os
import re
from datetime import date
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree


def deployment_url():
    configured = os.environ.get("AYAAT_SITE_URL", "").strip()
    if configured:
        site_url = configured.rstrip("/") + "/"
    else:
        repository = os.environ.get("GITHUB_REPOSITORY", "").strip()
        if not repository or "/" not in repository:
            raise SystemExit("Set AYAAT_SITE_URL to the public HTTPS address of the deployed site.")
        owner, name = repository.split("/", 1)
        path = "" if name.lower() == f"{owner}.github.io".lower() else name + "/"
        site_url = f"https://{owner}.github.io/{path}"

    parsed_url = urlparse(site_url)
    if parsed_url.scheme != "https" or not parsed_url.netloc or parsed_url.query or parsed_url.fragment:
        raise SystemExit("AYAAT_SITE_URL must be an HTTPS site base URL without a query or fragment.")
    return site_url


def main():
    parser = argparse.ArgumentParser(description="Prepare SEO metadata for a static Ayaat deployment.")
    parser.add_argument("--site-dir", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    site_dir = args.site_dir.resolve()
    site_url = deployment_url()

    index_path = site_dir / "index.html"
    html = index_path.read_text(encoding="utf-8")
    previous_site = re.search(r'<meta name="ayaat-site-url" content="([^"]+)"', html)
    if previous_site:
        html = html.replace(previous_site.group(1), site_url)
    html = html.replace("__AYAAT_SITE_URL__", site_url)
    repository_url = os.environ.get("AYAAT_REPOSITORY_URL", "").strip()
    if repository_url:
        parsed_repository_url = urlparse(repository_url)
        if parsed_repository_url.scheme != "https" or not parsed_repository_url.netloc:
            raise SystemExit("AYAAT_REPOSITORY_URL must use HTTPS.")
    link_href = escape_html(repository_url.rstrip("/") if repository_url else "__AYAAT_REPOSITORY_URL__", quote=True)
    html, updated_links = re.subn(
        r'(<a data-repository-link href=")[^"]+(")',
        lambda match: f"{match.group(1)}{link_href}{match.group(2)}",
        html,
        count=1,
    )
    if updated_links != 1:
        raise SystemExit("Could not find the GitHub repository link in index.html.")
    index_path.write_text(html, encoding="utf-8")

    namespace = "http://www.sitemaps.org/schemas/sitemap/0.9"
    ElementTree.register_namespace("", namespace)
    sitemap = ElementTree.Element(f"{{{namespace}}}urlset")
    urls = [(site_url, "1.0")]
    urls.extend((f"{site_url}?surah={number}", "0.8") for number in range(1, 115))
    for location, priority in urls:
        entry = ElementTree.SubElement(sitemap, f"{{{namespace}}}url")
        ElementTree.SubElement(entry, f"{{{namespace}}}loc").text = location
        ElementTree.SubElement(entry, f"{{{namespace}}}lastmod").text = date.today().isoformat()
        ElementTree.SubElement(entry, f"{{{namespace}}}priority").text = priority

    ElementTree.ElementTree(sitemap).write(
        site_dir / "sitemap.xml",
        encoding="utf-8",
        xml_declaration=True,
    )
    (site_dir / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {site_url}sitemap.xml\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
