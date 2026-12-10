// Reports are GitHub issues. The template names must match the files in
// .github/ISSUE_TEMPLATE, which also set the labels: GitHub ignores a label
// in the URL unless the reporter can manage the repository.

export const ISSUES_URL = "https://github.com/andesvel/nuto/issues";

/** Something in Nuto doesn't work. */
export const REPORT_BUG_URL = `${ISSUES_URL}/new?template=bug.yml`;

/** A short link leads to something harmful. */
export const REPORT_LINK_URL = `${ISSUES_URL}/new?template=link-report.yml`;
