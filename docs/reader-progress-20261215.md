# Reader progress preview

Pilot commit `e8f4c28a7103c334f6430769628b90668d933cf9` adds a shared top-right reading position ring to the Bible and Ephesians readers. Logical chapter/section counter appears on opening and fades during a page turn; tapping the ring reveals it. Percent uses verse-count weights for loaded Bible packs and text-length weights for publication sections, combined with scroll position. Publication scroll position is saved locally. No change to production V2 or to original navigation. Device acceptance tests remain required.
