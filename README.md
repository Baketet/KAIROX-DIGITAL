# KAIROX DIGITAL — Liquid Studio Website

A responsive multi-page static website built with HTML, CSS and vanilla JavaScript.

## Live website
https://baketet.github.io/KAIROX-DIGITAL/

## Pages
- index.html — studio homepage
- services.html — service overview
- work.html — clearly labelled internal design concepts (not client case studies)
- about.html — studio principles and working approach
- project.html — legacy project enquiry form; opens an email draft
- builder.html — early-access website-builder interface and limited visual concept preview
- builder.js — client-side preview interactions

## Website builder prototype status
The builder currently collects a business brief in the browser and updates a visual concept preview. It is a front-end prototype only. It does not call an AI model, create a complete multi-page website, save customer projects, authenticate users, collect payments, unlock downloads, or publish customer websites.

The preview is not a secure paywall. Do not represent this prototype as production AI generation or payment-gated delivery. A real paywall requires server-side project storage, private generated files, authenticated ownership checks, verified payment webhooks and server-authorized downloads.

## Enquiry handling
The legacy project form validates the brief and opens a pre-addressed email draft to the KAIROX DIGITAL business email. The visitor must review and press Send in their email application. The site does not store enquiries or provide server-side delivery.

## Hosting and deployment
- Public static hosting: GitHub Pages
- Deployment: GitHub Actions workflow at .github/workflows/pages.yml
- Source repository: https://github.com/Baketet/KAIROX-DIGITAL
- No paid domain is connected.

## Before production launch
1. Build a backend and database for accounts and projects.
2. Keep AI provider credentials on the server; never expose secrets in browser code.
3. Store generated project files privately and isolate customer previews.
4. Add authentication, authorization, rate limits and generation quotas.
5. Integrate a payment provider in test mode and verify transactions server-side.
6. Unlock downloads and publishing only after verified payment.
7. Add a privacy notice, retention policy and customer support process.
8. Test the full workflow on desktop and mobile.

## Honest current status
The public site is a static front end. The builder page is an interactive visual prototype; there is no production backend, AI generation, CRM, payment processing, customer project storage or secure delivery system.
