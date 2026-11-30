# Get THIVARA Solutions on Google (and every search engine)

Browsers (Chrome, Edge, Safari) do NOT decide search results. Search engines do:
- Google -> Chrome, Android, Safari search
- Bing -> Edge, and also powers DuckDuckGo and Yahoo
Your site shows in Edge/Bing but not Google because Google has not indexed it yet. Code cannot force this; you must tell Google.

## A. Google Search Console (do first, 10 minutes)
1. Go to https://search.google.com/search-console and sign in with the Gmail you want to own the site.
2. Add property -> choose "Domain" -> enter thivarasolutions.in
3. Google shows a TXT record. Add it at your domain provider (DNS). Click Verify.
   (Easier alternative: choose "URL prefix" -> https://thivarasolutions.in -> HTML tag. Paste the token in index.html where marked, redeploy.)
4. Left menu -> Sitemaps -> enter `sitemap.xml` -> Submit. Status must say "Success".
5. Top search bar -> paste https://thivarasolutions.in/ -> press Enter -> "Request indexing".
6. Wait 2 to 14 days. Check Pages -> "Indexed". Test with: site:thivarasolutions.in

## B. Bing Webmaster Tools (so Edge, DuckDuckGo, Yahoo are strong)
1. https://www.bing.com/webmasters -> Sign in -> "Import from Google Search Console" (fastest).
2. Submit the sitemap, then "URL Submission" for the homepage.

## C. Vercel settings that affect Google
- Settings -> Domains: make thivarasolutions.in the PRIMARY domain, www redirects to it.
- Edit the *.vercel.app domain -> set it to "Redirect to thivarasolutions.in" so Google does not index the wrong address.
- Settings -> Deployment Protection: must be OFF for Production (otherwise Google sees a login page).
- Settings -> General -> Root Directory: THIVARA-website-V6 (if your repo has this folder).

## D. Trust signals Google looks for (this is what moves you up)
1. Google Business Profile (business.google.com): name THIVARA Solutions, category "Computer consultant" or "Website designer", add phone, area served, photos. Verify it.
2. Same name/phone everywhere: Instagram, LinkedIn Company page, Facebook page, Justdial, Sulekha, IndiaMART.
3. Put your website link in the bio of Instagram/LinkedIn/Facebook/GitHub (these are free backlinks).
4. Ask 3-5 happy clients for Google reviews.
5. Write 1 helpful post per month (e.g. "Website cost for small shops in Tamil Nadu").

## E. Check list after indexing
- Search "THIVARA Solutions" -> your site should be #1 (brand name).
- Search "thivara solutions chennai", "doorstep laptop repair" etc. These take weeks/months.
