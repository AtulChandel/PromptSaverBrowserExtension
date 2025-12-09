# Prompt Saver - Chrome Extension

A simple yet powerful Chrome extension to save, manage, and reuse your AI prompts. Copy any prompt with one click and paste it into your favorite AI tools.

## Features

✨ **Save Prompts** - Store your favorite AI prompts with titles and categories
📋 **Copy with One Click** - Easily copy prompts to clipboard for use in any AI tool
🔍 **Search & Filter** - Find saved prompts by title, content, or category
✏️ **Edit Prompts** - Update existing prompts anytime
🗑️ **Delete Prompts** - Remove prompts you no longer need
💾 **Local Storage** - All prompts are saved locally on your device (privacy-first)

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked" and select the `prompt-saver` folder
5. The Prompt Saver icon will appear in your Chrome toolbar

## Usage

### Save a Prompt
1. Click the Prompt Saver icon in your toolbar
2. Click the "Save Prompt" tab
3. Enter a title for your prompt
4. Paste or type your prompt text
5. (Optional) Add a category for better organization
6. Click "Save Prompt"

### Use a Saved Prompt
1. Click the Prompt Saver icon
2. Go to "My Prompts" tab
3. Find your prompt and click "📋 Copy"
4. The prompt is now in your clipboard
5. Paste it into ChatGPT, Claude, Bard, or any AI tool

### Edit a Prompt
1. Go to "My Prompts" tab
2. Click "✏️ Edit" on any prompt
3. Make your changes
4. Click "💾 Update Prompt"

### Search Prompts
1. Go to "My Prompts" tab
2. Use the search box to filter by title, content, or category

## File Structure

```
prompt-saver/
├── manifest.json      # Extension configuration
├── popup.html         # Main UI
├── popup.css          # Styling
├── popup.js           # Logic and functionality
├── background.js      # Service worker
├── images/           # Icons
└── README.md         # This file
```

## Privacy

- All prompts are stored locally in Chrome's storage
- No data is sent to external servers
- No tracking or analytics
- You have complete control over your prompts

## Future Enhancements

- Export/Import prompts
- Sync prompts across devices
- Prompt templates with variables
- Keyboard shortcuts
- Categories and tags
- Favorites feature
- Backup and restore

## License

MIT License - Feel free to modify and distribute

## Support

Found a bug? Have a feature request? Feel free to create an issue!

---

Made with ❤️ for prompt engineers and AI enthusiasts
