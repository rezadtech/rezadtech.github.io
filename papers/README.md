# Adding a published paper

This folder is the source for the **Published papers** list on [the Blog page](../blog.html).

## Add a paper manually

1. Create a new Markdown file in this folder. Use a short, descriptive filename, for example `2027-new-photonic-paper.md`.
2. Copy the template below into the file.
3. Replace the values with the paper's actual publication details.
4. Save and commit the file, then push it to the `main` branch. GitHub Actions rebuilds and publishes the Blog page automatically.

```yaml
---
title: "Full title of the paper"
authors: "Your Name and Co-author"
journal: "Journal Name"
year: "2027"
volume: "12"
pages: "100–110"
doi: "10.xxxx/xxxxx"
url: "https://doi.org/10.xxxx/xxxxx"
summary: "One or two sentences describing the paper."
draft: false
---
```

### Fields

- `title`: paper title.
- `authors`: author names in the preferred citation order.
- `journal`: journal or conference name.
- `year`: four-digit publication year.
- `volume` and `pages`: optional bibliographic details.
- `doi`: DOI without the `https://doi.org/` prefix. Optional.
- `url`: preferred public landing page. If omitted and a DOI is supplied, the DOI link is used.
- `summary`: short description displayed in the list.
- `draft`: set to `true` to hide a record until it is ready; otherwise use `false`.

The page is generated from these Markdown files by `scripts/build.py`. You normally do not need to edit `blog.html` to add a paper. Do not put a paper's full copyrighted PDF in the repository unless you have permission; link to the publisher or DOI instead.
