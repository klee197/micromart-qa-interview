# QA Interview Exercise

## Overview

You are given a small "Micromart" product catalog web app. Your task is to write E2E tests for the critical flows.

## Setup

```bash
npm install
npm run dev
```

The app will be available at **http://localhost:4173**.

## Running Cypress

With the dev server running in one terminal, open Cypress in another:

```bash
npm run cy:run
```

There is a placeholder spec at `cypress/e2e/example.cy.ts` — replace it with your tests.

## Login

The app has a simple login screen. Use these credentials:

- **Username:** `admin`
- **Password:** `admin123`

## What to Test

Explore the application and decide which flows and behaviors are most important to cover with E2E tests. There is no predefined checklist, we want to see how you think about test prioritization and what you consider critical.

This exercise should take around **60 minutes**, please don't spend significantly more than that. Focus on quality over quantity: a few well-thought-out tests that verify meaningful behavior are more valuable than many shallow ones.