import random

request = """I'm planning a Christmas lesson as my Klassensprecher for tomorrow's last lesson, and I thought of doing a sort of Christmas taboo. I'm going to have two variations.
One is where one person stands up and the whole team (there will be four teams, maximum 26 people) has to explain the word to that person without saying the forbidden words. The other is the classic taboo version, where that one person has to describe it to the others.
Now, I want you to go ahead and come up with a lot of easy words that everyone knows, things that everyone has an idea of what they are regardless of their English level, because we're in Austria. You can use some Austrian things that teenagers, or school students, would know of that aren't all necessarily Austrian in English. Make it really hard, so choose words that are really tempting to use, such that it becomes difficult for the students to describe it. I want you to go ahead and turn those into an interactive game HTML file with Christmas vibes. It should have a beautiful, easy to use, and simple Christmas interactive interface.
I should be able to set up a timer, and I should also be able to click next and previous cards. There should be animations and just a beautiful Christmas vibe."""

seed = len(request) % 997
rng = random.Random(seed)

hero = rng.choice(["cinematic_center", "artistic_asymmetry", "editorial_split"])
font = rng.choice(["Satoshi", "Cabinet Grotesk", "Outfit", "Geist"])
components = rng.sample([
    "Inline Typography Images",
    "Horizontal Accordions",
    "Infinite Marquee",
    "Testimonial Carousel",
], 3)
gsap = rng.sample([
    "Scroll Pinning (pinned text + moving cards)",
    "Image Scale & Fade on Scroll",
    "Scrubbing Text Reveal",
    "Card Stacking",
], 2)

print(f"chars={len(request)} seed={seed}")
print(f"hero={hero}")
print(f"font={font}")
print(f"components={components}")
print(f"gsap={gsap}")
