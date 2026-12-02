# Send reports to Teams automatically (one-time setup, about 10 minutes)

When this is set up, pressing **Send to Teams** in the app uploads the **Word + PDF** into a
Teams channel's *Files* tab and posts a message in the channel. You don't have to pick
anything on the phone.

The setup uses the **Workflows** app in Teams (Power Automate). It needs no premium licence:
the Teams webhook trigger, SharePoint and Teams actions are all standard.

> Without this setup, the app still works: **Share PDF** opens the phone's share menu (pick
> Teams → the chat/channel), and the Word file is saved to *Downloads*. Android only lets
> websites share PDFs and pictures through that menu, which is why Word needs this workflow.

---

## Step 1 – Create the workflow

1. In Teams, open **Workflows** (left bar → *Apps* → search “Workflows”).
2. **Create** → **Create from blank**. Name it e.g. `Vehicle reception upload`.
3. Trigger: search **When a Teams webhook request is received**.
   Set **Who can trigger the flow** = **Anyone**.

## Step 2 – Read the data sent by the app

Add action **Data Operation → Parse JSON**:

* **Content** (use *Expression*):
  ```
  json(string(triggerBody()))
  ```
* **Schema**: paste this

```json
{
  "type": "object",
  "properties": {
    "title":   { "type": "string" },
    "message": { "type": "string" },
    "vin":     { "type": "string" },
    "model":   { "type": "string" },
    "date":    { "type": "string" },
    "doneBy":  { "type": "string" },
    "files": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "name":          { "type": "string" },
          "contentType":   { "type": "string" },
          "contentBase64": { "type": "string" }
        }
      }
    }
  }
}
```

## Step 3 – Save the files in the channel's Files tab

Add action **Control → Apply to each**, with input **`files`** (from *Parse JSON*). Inside it,
add **SharePoint → Create file**:

| Field | Value |
|---|---|
| Site Address | your team's SharePoint site (pick it from the list) |
| Folder Path | `/Shared Documents/<Channel name>/Vehicle receptions` (a folder of your channel) |
| File Name | Expression: `items('Apply_to_each')?['name']` |
| File Content | Expression: `base64ToBinary(items('Apply_to_each')?['contentBase64'])` |

*Tip: the channel “General” is the folder `/Shared Documents/General`. Create the
“Vehicle receptions” folder once in the channel's Files tab.*

## Step 4 – Post a message in the channel

After the *Apply to each* (outside of it), add **Microsoft Teams → Post message in a chat or channel**:

| Field | Value |
|---|---|
| Post as | Flow bot |
| Post in | Channel |
| Team / Channel | your team and channel |
| Message | `message` (from *Parse JSON*), plus e.g. “Files are in Files › Vehicle receptions” |

## Step 5 – Copy the URL into the app

1. **Save** the workflow.
2. Open the trigger (*When a Teams webhook request is received*) and copy the **HTTP URL**.
3. On each phone, in the app: **⚙️ Settings → Teams workflow URL** → paste → **Test connection**.
   A test message and `connection-test.txt` should appear in the channel.

> **Keep the URL private.** Anyone who has it can post files to that channel. Share it only
> with your team (for example in a private chat), and don't post it in public places.
> If it leaks, delete the workflow and create a new one.

## Troubleshooting

* **Nothing arrives:** open the workflow → *Run history*. A failed run shows which step
  went wrong (often the Folder Path).
* **Error 401:** the trigger's *Who can trigger the flow* is not set to **Anyone**.
* **Your organisation blocks the Workflows app or the “Anyone” option:** ask IT to allow it
  for this workflow, or keep using the share menu.
