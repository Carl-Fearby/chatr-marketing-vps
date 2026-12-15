# Chatr homepage

Open index.html directly. All fonts and artwork are local. External navigation uses the public Chatr and GitHub sites. Change the Launch Chatr link to the app entry point before deploying. The demo dialog stores messages only in the current document.

## Adding a feature

Duplicate a complete article with class benefit inside the benefits section. Give the image its own file in assets/icons and change the image src, heading and paragraph. Use a transparent square PNG or SVG. Match the existing front-facing cyan glass with a dark interior, sharp highlights and no floor. Adjust the --size custom property on the glass wrapper to compensate for transparent margins. CSS supplies the shadow and reflection.

## Reusing the preview

Copy the showcase figure with showcase.css and assets/media. Put it inside a positioned parent with explicit height, or override its position to relative and set its width for inline use. Its internal sizes follow the width of the figure. The desktop and phone are separate HTML elements inside it. Edit the contact list, initials, message list, timestamps and phone bubbles directly. The preview is illustrative. The interactive chat is a separate native dialog controlled by main.js.

The wave is an independent SVG. Edit the paths, gradient stops and glow filters in assets/media/wave.svg. The mountain attachment can be replaced independently. The brand folder holds the transparent wordmark and simplified favicon. Font licences are included alongside the fonts.
Each glass wrapper uses one independent transparent asset. Set --floor to position its contact light, --light to tune the colour and location of the highlights, and --size to adjust the visible size. The pseudo-elements generate the sharp reflection and broad light spill separately.
