# Security policy

## Supported versions

Only the current `master` branch is supported. There are no releases to
back-port fixes to.

## Reporting a vulnerability

Report it through GitHub private security advisories:

<https://github.com/lohjo/my-website/security/advisories/new>

Please do not open a public issue for a vulnerability.

Include what you did, what happened, and what you expected. A proof of concept
helps. You should get a first reply within a week. This is a personal project
maintained in spare time, so there is no guaranteed fix window and no bounty.

## Scope

This is a static content site. It has no accounts, no user input and no
database. The one server-rendered route is `/api/og`, which builds a social
preview image from a `title` query parameter.

Findings about the site's own code, its dependencies or its build and deploy
configuration are in scope. Findings about GitHub or Vercel themselves belong
to those vendors.
