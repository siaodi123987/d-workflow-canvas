# D’s Workflow Canvas

[繁體中文](README.md) · **English** · [日本語](README.ja.md)

What happens if the player reaches a locked gate without the key? Lay out both outcomes on the canvas, then click either one to trace the decisions that led there. The same approach works for a release checklist or a support flow with several possible endings.

D’s Workflow Canvas runs offline in your browser. Download it once, open the HTML file, and start mapping. [Download the latest ZIP](https://github.com/siaodi123987/d-workflow-canvas/releases/latest/download/D-Workflow-Canvas.zip)

## Draw your first branch

1. Unzip the download and open `index.html` in Edge, Chrome, or Firefox. Choose **English** in the language menu at the top right. Switching languages keeps everything you write in its original language.
2. Right-click the empty canvas, choose **Add decision**, and name the card **Does the player have the key?**
3. Drag from the **Yes** branch to an empty spot. Choose **Add step** and name it **Open the gate**. The new card is already connected. Repeat from **No** with a step called **Look for the key**.
4. Click **Open the gate**. Its path stays bright while the other branch dims. Double-click a title or description whenever you want to edit it.

## Working with a larger canvas

- **Keep related steps together.** Drag a box around several cards to group them. Use large cards as section headings, or give related cards the same color.
- **Follow one route.** Select a connected card to highlight its upstream and downstream paths. Click the background to see the whole canvas at normal brightness again.
- **Tidy up a selection.** Click **Arrange selection** repeatedly to cycle through top, center, and bottom alignment. Click **Fit to view** to bring the whole map back into view.
- **Move around.** Right-drag the background to pan, or hold Space and drag with the left mouse button. Scroll to zoom.

## Save, share, or embed

Your work saves automatically in the current browser. Before moving the files, switching browsers, or clearing browser data, use **Export JSON**. Open the canvas on another machine and choose **Import** to continue from that copy.

To host the canvas yourself, copy `index.html`, `style.css`, `canvas.js`, `app.js`, and `LICENSE` into a directory on your site. Link directly to the page or embed it in an iframe. Each visitor’s browser stores its own canvas. You can adapt and redistribute the project under the [MIT License](LICENSE).
