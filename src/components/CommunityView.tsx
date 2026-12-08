import React, { useState } from 'react';
import { ImagePlus, Megaphone, Users } from 'lucide-react';
import { COMMUNITY_LEADERS } from '../data/directories';
import { usePlatform } from '../context/PlatformContext';

export const CommunityView: React.FC = () => {
  const { state, postAnnouncement } = usePlatform();
  const [community, setCommunity] = useState(COMMUNITY_LEADERS[0].community);
  const [leaderName, setLeaderName] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [image, setImage] = useState<string | undefined>(undefined);
  const [submittedNote, setSubmittedNote] = useState(false);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaderName.trim() || !title.trim() || !body.trim()) return;
    postAnnouncement({
      community,
      leaderName: leaderName.trim(),
      title: title.trim(),
      body: body.trim(),
      image,
    });
    setLeaderName('');
    setTitle('');
    setBody('');
    setImage(undefined);
    setSubmittedNote(true);
    setTimeout(() => setSubmittedNote(false), 4000);
  };

  const approvedPosts = state.announcements.filter((a) => a.status === 'approved');

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Community Centre
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          Community Leaders &amp; Ward Announcements
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          View recognised community leaders per neighbourhood. Leaders can submit announcements with image attachments for admin approval before publication.
        </p>
      </div>

      {/* Community Leaders Directory */}
      <div>
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-neutral-950" />
          <h2 className="font-display text-lg font-bold text-neutral-950">
            Community Leaders by Neighbourhood
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_LEADERS.map((group) => (
            <div key={group.community} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-xs font-semibold text-lime-700">{group.province}</p>
              <h3 className="mt-0.5 font-display text-base font-bold text-neutral-950">
                {group.community}
              </h3>
              <ul className="mt-3 space-y-2 border-t border-neutral-100 pt-3">
                {group.leaders.map((leader) => (
                  <li key={leader.name} className="text-xs">
                    <span className="font-bold text-neutral-950">{leader.name}</span>
                    <p className="text-neutral-600">
                      {leader.role} · {leader.ward}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Leader Announcement Submission + Approved Feed */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-lime-400" />
            <h2 className="font-display text-lg font-bold">Post Leader Announcement</h2>
          </div>
          <p className="text-xs text-neutral-400">
            All announcements enter admin moderation and appear publicly once approved.
          </p>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">Community</label>
            <select
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            >
              {COMMUNITY_LEADERS.map((g) => (
                <option key={g.community} value={g.community}>
                  {g.community}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">Leader Name</label>
            <input
              type="text"
              required
              value={leaderName}
              onChange={(e) => setLeaderName(e.target.value)}
              placeholder="e.g., Thabo Mokoena"
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">Announcement Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline..."
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">Details</label>
            <textarea
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Time, venue, and key community notice..."
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-neutral-700 bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-neutral-200 hover:border-lime-400">
              <ImagePlus className="h-4 w-4 text-lime-400" />
              <span>{image ? 'Image Attached (Change)' : 'Attach Image (Optional)'}</span>
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </label>
          </div>

          {submittedNote && (
            <p className="rounded-lg bg-lime-400/20 px-3 py-2 text-xs font-semibold text-lime-300">
              Announcement submitted! Awaiting Admin approval before publishing.
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            Submit for Admin Approval
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-lg font-bold text-neutral-950">
            Published Announcements ({approvedPosts.length})
          </h2>
          {approvedPosts.map((post) => (
            <article key={post.id} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <p className="text-xs font-medium text-neutral-500">
                {post.community} · By {post.leaderName} ·{' '}
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-neutral-950">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{post.body}</p>
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="mt-4 max-h-64 w-full rounded-xl object-cover border border-neutral-100"
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
