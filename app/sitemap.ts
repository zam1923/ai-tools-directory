export const dynamic = "force-static";
import { MetadataRoute } from 'next'
import { tools, categories, professions, comparisons } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aitoolweekly.vercel.app'
  
  const staticPages = [
    { url: baseUrl, changeFrequency: 'daily' as const, priority: 1 },
    { url: `${baseUrl}/tools`, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${baseUrl}/categories`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/compare`, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${baseUrl}/best-for`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/free-tools`, changeFrequency: 'daily' as const, priority: 0.8 },
  ]

  // Tool pages
  const toolPages = tools.map(tool => ({
    url: `${baseUrl}/tool/${tool.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Category pages
  const categoryPages = categories.map(cat => ({
    url: `${baseUrl}/category/${cat.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Profession pages
  const professionPages = professions.map(prof => ({
    url: `${baseUrl}/best-for/${prof.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  // Comparison pages (from explicit comparisons)
  const comparisonPages = comparisons.map(comp => {
    const sorted = [comp.tool_a_id, comp.tool_b_id].sort()
    return {
      url: `${baseUrl}/compare/${sorted[0]}-vs-${sorted[1]}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }
  })

  // Pricing pages
  const pricingPages = tools.map(tool => ({
    url: `${baseUrl}/pricing/${tool.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  // Alternatives pages
  const alternativesPages = tools.map(tool => ({
    url: `${baseUrl}/alternatives/${tool.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  // Same-category comparison pages (top pairs only for sitemap)
  const catComps: MetadataRoute.Sitemap = []
  const catGroups: Record<string, string[]> = {}
  for (const t of tools) {
    if (!catGroups[t.category]) catGroups[t.category] = []
    catGroups[t.category].push(t.id)
  }
  for (const ids of Object.values(catGroups)) {
    for (let i = 0; i < Math.min(ids.length, 8); i++) {
      for (let j = i + 1; j < Math.min(ids.length, 8); j++) {
        const sorted = [ids[i], ids[j]].sort()
        const slug = `${sorted[0]}-vs-${sorted[1]}`
        if (!comparisonPages.some(p => p.url.endsWith(slug))) {
          catComps.push({
            url: `${baseUrl}/compare/${slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.4,
          })
        }
      }
    }
  }

  return [
    ...staticPages,
    ...toolPages,
    ...categoryPages,
    ...professionPages,
    ...comparisonPages,
    ...pricingPages,
    ...alternativesPages,
    ...catComps,
  ]
}
