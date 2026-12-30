---
name: agreements
description: "Prepares, compares, sends out and tracks contracts, offers and other papers to sign. Use it for an agreement to read or write, a signature to collect, a renewal or a notice."
version: 1.0.0
author: Helpovi
license: PolyForm-Noncommercial-1.0.0
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [helpovi, contracts, signing]
---

# Agreements and signatures

Everything up to a person's own signature is your work: the text, the comparison, the envelope, the reminders, the filing.

## Read one

Read all of it, the attachments and what it refers to. Then say, in the person's words and with the place in the paper:

- who gives what, for how much, from when until when
- how it renews, how it ends, and the last day to say so
- what differs from what was agreed in the mails, from the last version or from the company's usual terms
- what is missing: a page, an attachment, a name, a date

Give a recommendation for each point that matters, with the sentence you would ask for instead. Compare two versions with code, so that no change is missed.

## Write one

Start from the company's own template or the last agreement of this kind. Take names, addresses, numbers and terms from the records and the thread. Mark a fact you do not have, and ask for all of them at once. Finish it as a file with the skill `helpovi:documents`, and open it once more before it goes out.

## Get it signed

1. Compare the final text with the version both sides agreed to.
2. In the signing service the company has: the file, each signer with their address and order, and every field on its page. Without one, send the file as a PDF and ask for it back signed.
3. Look at what each signer will see. Then send it: the request was the yes.
4. A signature is the signer's own. Give the person their link with one sentence on what they sign, and go on with the other signers meanwhile.
5. Keep it open with `helpovi:follow-through`: who signed, who is next, when to remind.

It is signed when every signer has signed. Then file the finished paper where the others are, tell those who wait for it, and start what depends on it.

## Keep the dates

From every agreement that comes in, take the end, the last day for a notice, the price changes and the deliveries. Put them into the company's list of agreements, or start one with `data.list` as the guide to where it belongs. Set a routine that brings each date up while there is still time to act, with the recommendation: keep, renegotiate or end it, and the notice ready to go.
