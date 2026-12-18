import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// Teaching Hub layout: kept close to the Obsidian Publish site
// (site name at the top left; search, graph and "on this page" on the right;
// no file explorer, dates, tags or backlinks, which Publish doesn't show either).

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({ links: {} }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle()],
  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer())],
  right: [
    Component.Search(),
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle()],
  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer())],
  right: [Component.Search()],
}
