# PickyBits User Guide

## Inspect and edit binary files on Mac and iPad

# Part I — Getting started

# Chapter 1: Meet PickyBits

PickyBits is a hex editor and binary analyzer. It shows the bytes of any file, lets you change them, and uses *grammars* to explain what they mean.

## What you need

- A Mac with macOS 14 or later, or an iPad with iPadOS 17 or later.

PickyBits's menus and buttons are in English.

## Words used in this guide

| Word | Meaning |
| --- | --- |
| **Offset** | The position of a byte, counted from 0 at the start of the file |
| **Grammar** | A description of a file format that PickyBits uses to build a structure tree |
| **Inspector** | The side panel with the **Value**, **Search** and **Histogram** tabs |
| **Structure pane** | The panel under the bytes that shows the tree |

# Chapter 2: Open, create and save files

## Open a file

Choose **Open File…** on the start screen, or **File ▸ Open…** on the Mac. PickyBits can open any kind of file.

## Create a file

Choose **New Document**, or **File ▸ New**, then switch to **Insert** and start typing.

## Work with several files

The file name in the toolbar pulls down the list of open documents. Choose one to switch to it, or use the cross beside it to close it. An orange dot marks unsaved changes. You can also press `⇧⌘O`, or move between documents with `⇧⌘[` and `⇧⌘]`.

## Save

- **Save** (`⌘S`) writes your changes to the file.
- **Save As…** (`⇧⌘S`) writes a new file and continues working in it.

PickyBits asks before closing a document with unsaved changes.

# Chapter 3: Find your way around

## The window

| Area | What it is for |
| --- | --- |
| Toolbar | Text encoding, unit size, byte order, bytes per row, **Overwrite** or **Insert**, and more tools |
| Hex view | Offsets, byte values and the text column |
| Structure pane | The tree a grammar makes of the file (`⇧⌘P`) |
| Inspector | **Value**, **Search** and **Histogram** (`⌥⌘I`) |
| Status strip | Start, end, length and first bytes of the selection, and the file size |

When the toolbar is short of room, some buttons move into the overflow menu at its end.

# Part II — Reading and editing bytes

# Chapter 4: Read the hex view

## Columns

The left column is the offset in hexadecimal. The middle holds the byte values, and the right column shows the same bytes as text. Bytes with no printable character appear as a dot.

## Unit size and byte order

Choose **Byte**, **Word (2)**, **DWord (4)** or **QWord (8)** to group bytes into larger values, and **Little-endian** or **Big-endian** to set their order. This changes only what you see, never the file. The text column stays byte based.

## Bytes per row

Choose 8, 16, 24 or 32 bytes per row, or **Auto-fit**.

## Select

Click or tap a byte, then drag to extend. On iPad, touch and hold before dragging. With a keyboard, hold `⇧` while moving. `Tab` moves between the hex and text columns.

# Chapter 5: Edit bytes

## Overwrite or insert

In **Overwrite** mode, typing replaces bytes. In **Insert** mode, typing adds bytes and moves the rest along. Switch with the control in the toolbar or with `⌘I`.

## Type

In the hex column, type hexadecimal digits. In the text column, type text; it is written in the chosen encoding.

## Delete

In **Insert** mode, deleting removes bytes. In **Overwrite** mode, deleting a single byte sets it to zero. Deleting a selection of several bytes removes them.

## Paste

Text made of pairs of hexadecimal digits is pasted as those bytes. Other text is pasted in the current encoding.

## Undo

Use `⌘Z` and `⇧⌘Z`.

## The iPad keypad

The hex keypad has the digits, delete keys and arrows. **Select** makes the arrows extend the selection. Show or hide it with the **Keypad** button.

# Chapter 6: Inspect values

Open the inspector and choose **Value**. It shows the bytes at the cursor as each number type that fits, from `UInt8` to `Float64`.

1. Choose the **Byte order**.
2. Choose **Show as** to use hex, unsigned, signed, octal or binary in the hex view.
3. To change a value, edit its field and press Return. The new value overwrites the bytes at the cursor.

# Chapter 7: Text encodings

## Choose an encoding

Use the encoding menu in the toolbar. PickyBits offers ASCII, ISO 8859-1 and 8859-2, Windows 1250, 1251 and 1252, Mac OS Roman, UTF-8, UTF-16 (little and big endian), Shift JIS and EUC-JP.

## Compare code pages

If text looks wrong, select some of it and choose **Compare Code Pages…** from the **Analyze** menu or the toolbar's **More** menu. The same bytes are shown under every encoding. Choose **Use** beside the one that reads correctly.

# Part III — Finding things

# Chapter 8: Search and go to a position

## Search

Press `⌘F`, or open the inspector's **Search** tab, and pick a kind of search.

| Kind | What you enter |
| --- | --- |
| **Text** | Words, an encoding, and whether case matters |
| **Number** | A value, its type, size and byte order |
| **Mask** | Hex bytes, where `?` stands for half a byte and `??` for a whole one |
| **Strings** | An encoding and a minimum length |

Turn on **Selection only** to limit the search. Move between matches with `⌘G` and `⇧⌘G`, or choose one in the list.

## Go to a position

Press `⌘L` and enter one of these.

| Entry | Goes to |
| --- | --- |
| `0x1F` or `1Fh` | That hexadecimal offset |
| `255` | That decimal offset |
| `+16` | 16 bytes after the cursor |
| `-4` | 4 bytes before the end of the file |

# Chapter 9: Use the histogram

Press `⇧⌘H`, or open the inspector's **Histogram** tab. It counts how often each byte value occurs in the whole file or the selection.

- **Log scale** makes rare values visible.
- **Absent values** also lists values that never occur.
- The summary gives the number of bytes, distinct values, entropy and the most common value.

Choose **Find This Byte** on a row to search for it.

# Part IV — Structure and grammars

# Chapter 10: Read a file's structure

## Show the tree

Choose **Structure** in the toolbar, or **Analyze ▸ Show Structure**. PickyBits picks a grammar from the file's signature or extension. To choose another, or **None**, use the grammar menu at the top of the pane.

## Built-in grammars

| Kind | Formats |
| --- | --- |
| Images and textures | PNG, JPEG, GIF, BMP, TIFF, WebP, ICO, TGA, QOI, DDS, KTX, KTX2 |
| Audio and video | MP4 and QuickTime, Matroska and WebM, AVI, WAV, AIFF, CAF, FLAC, Ogg, AAC, AC-3, AU, MIDI, MPEG-TS, H.264 |
| Programs | Mach-O, ELF, PE, COFF, WebAssembly |
| Archives | ZIP, TAR |
| Data | SQLite databases and journals, dBASE, shapefiles |
| Captures and protocols | PCAP, PCAPNG, snoop, BTSnoop, ERF, Network Monitor, DNS, DHCP, TLS, HTTP/2 |

A grammar describes layout. Compressed or coded data appears as raw bytes, and some variants of a format are not followed.

## Use the tree

Select a row to select its bytes, or click a byte to find its row. **Colors** tints the hex view by structure. **Auto** reads the file again after you edit. A warning triangle marks a value that does not fit the format.

# Chapter 11: Make your own grammar

## Start

Choose **New Grammar** from the grammar menu, then **Blank…** or a template. To change a built-in grammar, choose **Edit a Copy**.

## Build it

The editor has an outline of structures and elements, the settings for the selected item, and a preview. The preview reads the open document, or a test file you choose.

1. Add structures and elements.
2. Set each element's type, length, byte order, display and color.
3. Add conditions, repeats and required values where the format needs them.
4. Choose **Save** to keep the grammar and use it.

## Share it

Choose **Export** to save a `.pbgrammar` file. Opening such a file adds it to your grammars.

A grammar saved with a test file keeps a copy of that file's bytes on your device.

# Part V — Captures and live streams

# Chapter 12: Work with network captures

Open a PCAP or PCAPNG file and show the structure pane. Large captures are grouped into pages that are read when you open them.

Put the cursor in a packet, then choose a command from the **Analyze** menu or the toolbar's **More** menu.

| Command | What opens in a new document |
| --- | --- |
| **Open TCP Stream** | What that packet's sender sent on the connection, in order |
| **Open Reassembled Datagram** | The whole IP datagram the packet is a fragment of |
| **Open QUIC Handshake** | The TLS hello that side sent, if the client's first initial packet was captured |

PickyBits decrypts only QUIC initial packets, whose keys can be worked out from the capture itself.

# Chapter 13: Receive a live stream on Mac

1. Choose **File ▸ New Live Stream** (`⌥⌘N`).
2. Choose **Show Command…** and copy a command.
3. Run it in Terminal.

For example, a capture looks like this.

```sh
tcpdump -i en0 -U -w - | pbstream --connect 127.0.0.1:PORT --token TOKEN --type pcap
```

Use the command PickyBits shows, which has the real port, token and path to `pbstream`, the helper inside the app. Capturing with `tcpdump` usually needs administrator rights. Capture only traffic you are allowed to see.

While bytes arrive the document is read-only. **Follow Tail** keeps the newest bytes in view, **Pause** freezes the display and **Stop** ends the stream. Afterwards you can edit and save it.

PickyBits listens only on your own Mac. The token works once and expires after 10 minutes.

# Part VI — Output, settings and help

# Chapter 14: Copy, export and print

## Copy

`⌘C` copies the selection as hex and `⇧⌘C` as text. **Copy As** also offers a C array, Base64 and a hex dump.

## Export

**Save Selection As…** writes the selected bytes to a new file. **Export Hex Dump…** writes a text listing.

## Print

**Print…** (`⌘P`) prints the selection, or the whole document when nothing is selected, up to 1 MiB.

# Chapter 15: Themes

On the Mac, choose a theme from **View ▸ Theme**, or open **Manage Themes…**. On iPad, choose **Themes…** from the **More** menu.

Built-in themes are read-only. Duplicate one to change its colors, or make a new one. Themes can be imported and exported as JSON files.

# Chapter 16: Privacy and stored data

PickyBits does not send your files or anything about them to Pluria Labs by itself. A bug report holds only what you choose to put in it, and it is public. PickyBits keeps these on your device:

- records of unsaved edits, so they can be recovered;
- your grammars, their test files, and your themes;
- settings such as the chosen theme;
- a diagnostic log, crash reports and the bug reports you follow.

Saving a document or discarding its changes removes its recovery record. Read the [privacy policy](/pickybits/privacy.html) for details.

# Chapter 17: Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `⌘N` | New document |
| `⌘O` | Open |
| `⌘S`, `⇧⌘S` | Save, Save As |
| `⌘W` | Close the document (Mac) |
| `⌘P` | Print |
| `⌘Z`, `⇧⌘Z` | Undo, redo |
| `⌘C`, `⇧⌘C` | Copy as hex, copy as text |
| `⌘V`, `⌘A` | Paste, select all |
| `⌘F`, `⌘G`, `⇧⌘G` | Find, next, previous |
| `⌘L` | Go to position |
| `⌘I` | Overwrite or insert |
| `⌥⌘I` | Inspector |
| `⇧⌘P` | Structure pane |
| `⇧⌘H` | Histogram |
| `⇧⌘O` | Open documents |
| `⇧⌘[`, `⇧⌘]` | Previous, next document |
| `⌥⌘N` | New live stream (Mac) |

# Chapter 18: Troubleshoot common problems

## No structure appears

Choose a grammar from the grammar menu. If there is none for the format, make one.

## Text looks wrong

Use **Compare Code Pages…** to find the encoding.

## The file changed on disk

Another app or a sync service changed it. Choose **Keep My Version** to allow your save to replace it, or use **Save As…** to keep both.

## A live stream does not connect

The token works once and expires after 10 minutes. Start a new live stream and copy the new command.

## A grammar file cannot be used

The grammar menu offers **Unreadable Grammar Files** when there are some. Moving them aside keeps them; nothing is deleted.

## Still stuck

See [Support](/pickybits/support.html).
