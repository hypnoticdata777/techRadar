# ADR 0001: MVP stack

Date: 2026-12-31
Status: Accepted

## Context
Version 1 of Tech Radar is a single page with 23 cards. I need to see them, filter by ring, and add or move a card without losing its history.

## Decision
Plain HTML, CSS and JavaScript, with one JSON file, hosted on Vercel.

## Why
I want to master the base of web development, and for the scope of ADR 1 its enough. 

## Trade-offs
- I add and move cards by editing the file by hand.
- I’ll rebuild it later in React + TypeScript, with a SQL database.


