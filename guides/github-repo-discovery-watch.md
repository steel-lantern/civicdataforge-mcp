# GitHub Repo Discovery & Watch pilot

Build a shortlist of public repositories and keep track of changes that matter to your work. Search by phrase or look up known repositories by URL. A saved snapshot makes a later run return new or changed records. The results include source links and GitHub's reported license, fork, and archive status where available.

**Pilot interest is open.** The Actor is in local validation and has no public checkout link yet. The proposed rate is **$0.25 per 1,000 delivered repositories**, plus applicable Apify platform fees.

[Share a public repo search for the pilot](https://github.com/equinoxaifinance-rgb/civicdataforge-mcp/issues/new?title=Repo%20Discovery%20pilot&body=Public%20repository%20URLs%20or%20search%20phrase%3A%0A%0AChanges%20you%20would%20act%20on%3A%0A%0AHow%20often%20you%20would%20run%20it%3A)

Describe one search you repeat and the change you care about. Use public repository links in this public issue and keep tokens, private links, and internal details in your own systems.

## One real lookup

We ran the locally packaged Actor against the CivicDataForge repository on December 12, 2026. It returned one public repository, an MIT license detected by GitHub, and an unarchived status. An immediate repeat with the baseline snapshot returned zero changed records. [Source repository](https://github.com/equinoxaifinance-rgb/civicdataforge-mcp)

```json
{
  "repositories": ["equinoxaifinance-rgb/civicdataforge-mcp"]
}
```

Public search starts without a star or activity cap. The optional Under the Radar preset focuses on smaller active projects. Exact lookup accepts up to 50 public repository identifiers. Search can return up to 1,000 results for one GitHub query and reports when its source or requested limits stop a run. [GitHub Search API](https://docs.github.com/en/rest/search/search)
