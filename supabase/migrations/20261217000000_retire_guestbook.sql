-- Retire Bella's guestbook (approved by Greg 2026-12-17).
-- Keeps the messages table and its rows as they are: nothing is deleted.
-- Locks the table so the public anon key can no longer read, post or delete.
-- Touches only public.messages. email_signups and questions are unchanged.
-- Run once in the Supabase SQL Editor for Bella's project.

begin;

drop policy if exists "public can read messages" on public.messages;
drop policy if exists "public can insert messages" on public.messages;
drop policy if exists "public can delete messages" on public.messages;

-- RLS stays on with no policies, so anon and authenticated get zero rows.
alter table public.messages enable row level security;

-- Belt and braces: remove table privileges from the public roles too.
revoke all on table public.messages from anon, authenticated;

commit;
