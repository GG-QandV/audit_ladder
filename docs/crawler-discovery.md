# Crawler and agent discovery

The project publishes `sitemap.xml` (four canonical language pages with reciprocal
hreflang alternatives) and `llms.txt` (a short method overview, primary files and
limitations). Every language page links to both resources in its HTML head.
The sitemap includes a short XML comment for human/agent readers; comments are not
search directives. `llms.txt` is an optional convention, not a guarantee of agent discovery.

## robots.txt on GitHub project Pages

Robots rules are read from the **origin root**, not the project directory:

- Effective location: `https://gg-qandv.github.io/robots.txt`.
- Project copy: `https://gg-qandv.github.io/audit_ladder/robots.txt`.

The project copy documents this distinction and includes the sitemap URL. It does
not become effective robots policy merely by being present in this repository.
A missing root robots.txt (404) does not by itself prohibit crawling.

## Complete host-root setup

Publish `docs/host-root-robots.txt` as `robots.txt` at the root of the user-site
repository `GG-QandV/gg-qandv.github.io`. If that repository does not exist, the owner
must create it (the current GitHub integration cannot create repositories).
Enable its GitHub Pages from its actual publishing branch/root if needed.
If the repository exists but is not accessible, grant the integration access.

Before replacing an existing host robots.txt, preserve its rules and all existing
Sitemap entries. The supplied template allows the whole host, including other
projects: reconcile any existing policy rather than overwriting it blindly.
If a host-root site and robots.txt already exist, adding only this project's
Sitemap line may be sufficient.

Verify the origin URL returns HTTP 200 with the intended plain-text rules.
Verify the project sitemap returns XML, and each listed URL resolves to the
matching canonical language page. Submit the project's sitemap directly to search
engine webmaster tools if desired; root robots discovery is not required for that.

These files govern discovery/crawling, not access control, indexing guarantees or
model training permissions. The AGPL license remains in LICENSE.
