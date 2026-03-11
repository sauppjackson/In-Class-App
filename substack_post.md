# Building an App for People Who Hate Thinking About Money (With a Little Help from AI)

Let’s be real for a second: money is stressful. 

Walking into a financial advisor’s office for the first time? Terrifying. You sit across from someone in a suit, staring at complex spreadsheets, terrified they're judging you because you bought too much iced coffee this month instead of maximizing your Roth IRA.

Because of that fear, so many people just... avoid it. But if you’re somewhere in your 20s, 30s, or 40s, you have the biggest advantage possible on your side: **Time.** You just need a gentle nudge to get the ball rolling.

That’s exactly why I built **WealthGuide**. I wanted to create a financial advising app for the rest of us—people who want guidance, but want it without the anxiety of an in-person meeting.

---

### What I Actually Built

I wanted to keep things ridiculously simple while feeling premium. I decided to build a web app with two main pieces that talk to each other:

**1. A No-Nonsense Retirement Calculator**
I stripped away all the confusing inputs. You literally just punch in four things: your current age, when you want to retire, what you can invest each month, and what you think the market will return. 

It instantly does the math to show you what your money could turn into over time, just to prove that small habits actually add up.

**2. An AI Financial Mentor**
Numbers are cool, but they don't give you a strategy. So, I wired up an AI chatbot using the Purdue GenAI API (`llama3.1:latest`). 

But I didn't want it to act like a typical robot. I spent a lot of time explicitly prompting the AI to act like that one really encouraging friend who happens to be great with money. It’s built to be 100% judgment-free. It asks you what your actual life goals are, and it automatically reads the numbers you put into the calculator so you don't have to repeat yourself.

### How I Built It (Enter: Antigravity)

I'm really proud of how the app turned out—especially the sleek, dark-mode design with the glass panels—but I have to give credit where credit is due. 

I didn't do this entirely alone. **To build this app, I pair-programmed with Antigravity**, Google DeepMind's agentic AI coding assistant. 

Working with Antigravity was a game-changer for this project. Instead of spending hours hunting down syntax errors for the compound interest formulas or struggling to make the chat UI scroll perfectly, I was able to focus on the high-level architecture and the user experience. I came up with the idea, defined the exact look and feel I wanted (a premium FinTech aesthetic), and directed the workflow. Antigravity helped me rapidly write the HTML, CSS, and JavaScript to bring that vision to life. 

It was an incredible experience in modern development: I provided the creative direction and the problem we were solving, and Antigravity acted as my highly-capable dev partner to execute the code.

### Why This Matters

I really believe financial literacy shouldn't be locked behind expensive consultations or intimidating office visits. By leveraging AI—both in the app itself to give advice, and in the background using Antigravity to build it—we can make tools that actually help people take that first scary step toward building wealth.

If you’re interested in trying out WealthGuide, or just want to chat about what it’s like building apps alongside AI agents like Antigravity, hit me up!

**– Jackson**
