// src/app/api/contributions/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const username = process.env.GITHUB_USERNAME || "birukdjn";

    if (!token) {
      return NextResponse.json(
        { totalContributions: null, configured: false },
        { status: 200 }
      );
    }

    const query = `
      query {
        user(login: "${username}") {
          contributionsCollection {
            contributionCalendar {
              totalContributions
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
      // Cache the result for 1 hour (3600 seconds)
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      return NextResponse.json(
        { totalContributions: null, error: "GitHub API request failed" },
        { status: 200 }
      );
    }

    const data = await response.json();
    const total = data?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;

    return NextResponse.json({ totalContributions: total });
  } catch {
    return NextResponse.json({ totalContributions: null }, { status: 200 });
  }
}