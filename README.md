# Amandeep Kaur Dhaliwal — personal website

Live at: https://amandeepdhaliwal-uga.github.io (once the repository `AmandeepDhaliwal-UGA.github.io` exists and GitHub Pages is on)

Plain HTML and CSS: no build step, no installs. Edit a file, save, and the site updates.

## What each file is

| File | Page |
|---|---|
| `index.html` | Home: photo banner, bio, research areas, photo highlights, news, selected publications |
| `research.html` | Research, organized by the four dissertation chapters |
| `storymap.html` | Scrolling story map (Punjab → NC State → UGA → Cotton Belt) |
| `gallery.html` | Videos and all photos, in three groups |
| `portfolio.html` | Dissertation chapters with figures, grower reports, hackathons |
| `publications.html` | Papers and conference talks |
| `cv.html` | Education, awards, experience, teaching, outreach, skills |
| `404.html` | Shown when a link is broken |
| `assets/css/style.css` | Colors and layout for all pages (theme colors are at the top) |
| `assets/js/theme.js` | Light / Dark / Color-blind safe switch |
| `assets/js/ncvt_sites.js` | NCVT test-site dots on the story map (public research stations only) |
| `assets/img/gallery/` | Photos (resized, location data removed) |
| `assets/img/portfolio/` | Research figures and grower report pages (location removed) |
| `assets/video/` | Video clips (MP4, H.264) |

## Common updates

- **Add a news item:** in `index.html`, copy one `<li>...</li>` line under "News" and change the date and text.
- **Add a paper or talk:** in `publications.html`, copy one `<div class="pub">...</div>` block and edit it.
- **Add a photo:** put the file in `assets/img/gallery/` (about 1,100 px on the long side), then in
  `gallery.html` copy one `<figure>...</figure>` line and change the file name, alt text and caption.
- **Add a video:** put an MP4 in `assets/video/`; copy one `<figure class="video">` block in `gallery.html`.
  Keep each file under 25 MB. For long talks, upload to YouTube and embed instead.
- **Add a CV PDF:** put it in `assets/files/`, then link to it from `index.html` and `cv.html`.
- **Google Scholar:** the link is in `index.html` (twice) and `publications.html`. Search for `scholar.google` to change it.

You can edit files right on github.com (open the file, click the pencil icon, then "Commit changes"),
and the site updates on its own in about a minute. Or ask Claude to make the change.

## Privacy rules for this site

- No grower names, field names, towns, counties or coordinates. Black them out in reports and rename files.
- No satellite views that show what is around a grower's field.
- No numbers or findings from unpublished papers: describe the methods only.
- Remove location data from photos (re-saving through an image editor or resizer usually does this).
- Ask before posting photos where other people can be clearly recognized.

## If the site moves to a custom domain

The link-preview tags (`og:url`, `og:image`, `canonical`) at the top of each page use
`https://amandeepdhaliwal-uga.github.io/`. If you buy a domain such as `amandeepdhaliwal.com`, replace that address
in every `.html` file and add a file named `CNAME` containing just the domain.

## Preview on your computer

```powershell
py -3.12 -m http.server 8765 --bind 127.0.0.1 --directory "PATH\TO\personal-website"
```

Then open http://127.0.0.1:8765/ in a browser.
