import type { Metadata } from 'next'
import { getCityConfig } from '@/lib/city'
import { siteUrl } from '@/lib/site'

// The index page is a server component now, but its metadata stays here so
// the page itself does nothing but fetch and hand off to the client.
// [id]/page.tsx sets its own canonical, so it does not inherit this one.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>
}): Promise<Metadata> {
  const { city } = await params
  const config = getCityConfig(city)
  if (!config) return {}

  // Search Console (Nov-Dec 2026): ~1,500 impressions at position ~11, 3
  // clicks. The queries are "list", "how many" and "find my council member",
  // so the snippet now answers the count and points at the address lookup.
  const seats =
    config.atLargeCount > 0
      ? `${config.districtCount} district seats and ${config.atLargeCount} at-large`
      : `${config.districtCount} district seats`
  const title = `All ${config.totalMembers} ${config.fullCouncilName} Members, by District`
  const description =
    `Find your council member by address. All ${config.totalMembers} ` +
    `${config.fullCouncilName} members (${seats}), with how each one votes ` +
    `and the bills they sponsor.`
  const canonical = siteUrl(`/${city}/councilmembers`)

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: 'website' },
  }
}

export default function CouncilmembersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
