HOW TO UPDATE AISUNMAMEDOVA.COM

1. Make a copy of your current website folder first.

2. Copy everything in this package, except this README, into the main folder of your website, where index.html, hero.jpg and photo.jpg are now. Replace the old index.html. Keep hero.jpg, photo.jpg, and your contact and privacy pages.

3. To turn on live AI for the Lead Reply Agent:
   - In Vercel, open the project settings and add an environment variable named ANTHROPIC_API_KEY with your own key from the Claude Console.
   - Set a low monthly spending limit in the Claude Console.
   - Deploy again.
   Until then, the agent page shows prepared examples and says so.

4. Deploy, then open:
   /                         homepage
   /marketing-check/         AI Marketing Check
   /lost-lead-calculator/    Lost Lead Calculator
   /lead-reply-agent/        Lead Reply Agent

5. If you have a sitemap.xml, add the three new addresses.

6. Suggested text for your privacy page (ask your lawyer to check it):
   "The AI Marketing Check and the Lost Lead Calculator save your answers only in your own browser. If you use the Lead Reply Agent, your message is sent to an AI service (Anthropic) to write a draft reply. This website does not save the message. If you accept analytics, I also record that a tool was used, but not your answers or messages."

7. Events now sent to Google Tag Manager. Create triggers for the ones you want to count:
   check_start, check_complete, calculator_used, agent_run, agent_approved

8. To add a video to an app page, open that page's index.html and search for VIDEO.
