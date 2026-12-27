import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { EmailCopy } from './EmailCopy';
import OptionWheel from './OptionWheel';

interface VisitorNote {
  id: string;
  name: string;
  comment: string;
  date: string;
}

const STORAGE_KEY = 'satrio_visitor_notes_v2';

const INITIAL_NOTES: VisitorNote[] = [
  {
    id: 'seed-1',
    name: 'RAKA PRATAMA',
    comment: 'MOTION TRANSITIONS & SHADER DETAIL NYA RAPI BANGET, KERASA NIAT BIKINNYA.',
    date: 'DEC 2026',
  },
  {
    id: 'seed-2',
    name: 'ELENA VANCE',
    comment: 'CLEAN EDITORIAL LAYOUT AND SUPER SMOOTH SCROLL PACING. LOVE THE LAB!',
    date: 'DEC 2026',
  },
  {
    id: 'seed-3',
    name: 'NADIA PUTRI',
    comment: 'SUKA BANGET SAMA WARGALAPOR DAN GALERI FOTO DI THE LAB NYA.',
    date: 'DEC 2026',
  },
  {
    id: 'seed-4',
    name: 'MARCUS CHEN',
    comment: 'THE RIPPLE DISTORTION ON THE HERO PREVIEW CARD IS SUCH A NICE TOUCH.',
    date: 'DEC 2026',
  },
  {
    id: 'seed-5',
    name: 'DIMAS ARDIANSYAH',
    comment: 'BARU KALI INI LIHAT PORTOFOLIO DEV LOKAL YANG SHADER NYA SEHALUS INI.',
    date: 'DEC 2026',
  },
  {
    id: 'seed-6',
    name: 'SOFIA ALVAREZ',
    comment: 'GREAT TYPOGRAPHY CONTRAST. VERY EASY TO NAVIGATE AND READ.',
    date: 'DEC 2026',
  },
  {
    id: 'seed-7',
    name: 'BAGUS SETIAWAN',
    comment: 'SIPKT KAPAL TONGKANG NYA KEREN, KONSEP MARITIM TAPI TETAP MODERN.',
    date: 'NOV 2026',
  },
  {
    id: 'seed-8',
    name: 'DANIEL KIM',
    comment: 'HYPERSPEED TRANSITION INTO THE LAB CAUGHT ME OFF GUARD IN THE BEST WAY.',
    date: 'NOV 2026',
  },
  {
    id: 'seed-9',
    name: 'AULIA RAHMA',
    comment: 'MINIMALIS TAPI TETAP PUNYA KARAKTER. SUKSES TERUS SATRIO!',
    date: 'NOV 2026',
  },
  {
    id: 'seed-10',
    name: 'LIAM O’CONNOR',
    comment: 'THE 3D WORK RING AND SILHOUETTE HOVER STATE FEEL VERY POLISHED.',
    date: 'NOV 2026',
  },
  {
    id: 'seed-11',
    name: 'FAJAR NUGROHO',
    comment: 'LOADING SCREEN AWALNYA BIKIN PENASARAN, PAS MASUK LANGSUNG RAPI.',
    date: 'OCT 2026',
  },
  {
    id: 'seed-12',
    name: 'HANNAH LINDQVIST',
    comment: 'LOVE THE HOLOGRAPHIC CARD INTERACTION ON THE PORTRAIT AND ARCHIVE.',
    date: 'OCT 2026',
  },
  {
    id: 'seed-13',
    name: 'REZA MAULANA',
    comment: 'DETAIL KECIL KAYAK SCRAMBLE TEXT DAN COPY EMAIL NYA BIKIN BETAH EKSPLOR.',
    date: 'OCT 2026',
  },
  {
    id: 'seed-14',
    name: 'CHLOE TAN',
    comment: 'BOOKMARKING THIS FOR DESIGN INSPIRATION. SOLID FRONTEND ENGINEERING!',
    date: 'OCT 2026',
  },
];

export function VisitorNotesSection() {
  const [notes, setNotes] = useState<VisitorNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as VisitorNote[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_NOTES;
  });

  const [noteName, setNoteName] = useState('');
  const [noteComment, setNoteComment] = useState('');
  const [noteSubmitted, setNoteSubmitted] = useState(false);
  const [activeNoteIdx, setActiveNoteIdx] = useState(0);

  const noteLabels = useMemo(() => notes.map((n) => n.name), [notes]);
  const activeNote = notes[activeNoteIdx] ?? notes[0];

  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = noteName.trim();
    const cleanComment = noteComment.trim();
    if (!cleanName || !cleanComment) return;

    const entry: VisitorNote = {
      id: `note-${Date.now()}`,
      name: cleanName.toUpperCase(),
      comment: cleanComment.toUpperCase(),
      date: new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })
        .format(new Date())
        .toUpperCase(),
    };

    setNotes((prev) => [entry, ...prev]);
    setNoteName('');
    setNoteComment('');
    setNoteSubmitted(true);
    window.setTimeout(() => setNoteSubmitted(false), 2400);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${msgName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${msgName.trim() || '-'}\nEmail: ${msgEmail.trim() || '-'}\n\nMessage:\n${msgBody.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setMsgSent(true);
    window.setTimeout(() => setMsgSent(false), 2800);
  };

  const whatsappMessageUrl = `https://wa.me/6288242691630?text=${encodeURIComponent(
    `Halo Satrio, saya ${msgName.trim() || 'pengunjung portofolio'}. ${msgBody.trim()}`
  )}`;

  return (
    <section
      id="notes-contact"
      className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 pt-12 pb-[26vh] text-[var(--text)]"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-10">
        {/* Left Column: VISITOR NOTES (NAME & COMMENT) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2">
            <div className="font-ui opacity-70">[ VISITOR NOTES ]</div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal uppercase tracking-[-0.03em] leading-none">
              VISITOR NOTES
            </h2>
          </div>

          <form onSubmit={handleAddNote} className="space-y-5 max-w-lg">
            <div className="space-y-1.5">
              <label htmlFor="visitor-name" className="block font-ui opacity-75">
                NAME
              </label>
              <input
                id="visitor-name"
                type="text"
                required
                value={noteName}
                onChange={(e) => setNoteName(e.target.value)}
                placeholder="YOUR NAME"
                className="w-full border-b border-current/35 bg-transparent py-2 font-ui placeholder:text-current/40 focus:border-current focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="visitor-comment" className="block font-ui opacity-75">
                COMMENT
              </label>
              <textarea
                id="visitor-comment"
                rows={3}
                required
                value={noteComment}
                onChange={(e) => setNoteComment(e.target.value)}
                placeholder="LEAVE A NOTE OR IMPRESSION..."
                className="w-full resize-none border-b border-current/35 bg-transparent py-2 font-ui placeholder:text-current/40 focus:border-current focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-5 pt-1">
              <button
                type="submit"
                className="border border-[#000000] px-5 py-2 font-ui text-[#000000] hover:bg-[#000000] hover:text-[#ffffff] transition-colors cursor-pointer"
              >
                POST NOTE [ + ]
              </button>
              {noteSubmitted && (
                <span className="font-ui opacity-80">NOTE ADDED!</span>
              )}
            </div>
          </form>

          {/* Recent Notes OptionWheel + Active Comment */}
          <div className="space-y-4 pt-4 max-w-lg">
            <div className="flex items-center justify-between font-ui opacity-60">
              <span>RECENT NOTES ({notes.length})</span>
              <span>SCROLL OR DRAG WHEEL</span>
            </div>

            <div className="relative h-[230px] w-full border-y border-[#000000]/15">
              <OptionWheel
                items={noteLabels}
                defaultSelected={0}
                textColor="rgba(0, 0, 0, 0.42)"
                activeColor="#000000"
                side="left"
                fontSize={1.35}
                spacing={1.55}
                curve={0.85}
                tilt={6}
                blur={1.2}
                fade={0.28}
                smoothing={200}
                inset={12}
                loop={false}
                draggable
                onChange={(index) => setActiveNoteIdx(index)}
                className="font-editorial"
              />
            </div>

            {activeNote && (
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between font-ui opacity-65">
                  <span>{activeNote.name}</span>
                  <span>{activeNote.date}</span>
                </div>
                <p className="font-ui leading-relaxed">&ldquo;{activeNote.comment}&rdquo;</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: DIRECT CONTACT & SEND MESSAGE */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2">
            <div className="font-ui opacity-70">[ CONTACT &amp; MESSAGE ]</div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal uppercase tracking-[-0.03em] leading-none">
              GET IN TOUCH
            </h2>
          </div>

          {/* Direct Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-current/20 py-5">
            <div className="space-y-1">
              <div className="font-ui opacity-60">EMAIL</div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block font-ui break-all underline underline-offset-4 hover:opacity-65 transition-opacity"
              >
                {PROFILE.email}
              </a>
              <div className="pt-1">
                <EmailCopy />
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-ui opacity-60">INSTAGRAM</div>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-ui underline underline-offset-4 hover:opacity-65 transition-opacity"
              >
                <span>@SATRIOARP</span>
                <span>↗</span>
              </a>
            </div>

            <div className="space-y-1">
              <div className="font-ui opacity-60">WHATSAPP</div>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-ui underline underline-offset-4 hover:opacity-65 transition-opacity"
              >
                <span>+62 882-4269-1630</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Send Message Form */}
          <form onSubmit={handleSendEmail} className="space-y-5 max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="msg-name" className="block font-ui opacity-75">
                  YOUR NAME
                </label>
                <input
                  id="msg-name"
                  type="text"
                  required
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                  placeholder="NAME"
                  className="w-full border-b border-current/35 bg-transparent py-2 font-ui placeholder:text-current/40 focus:border-current focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="msg-email" className="block font-ui opacity-75">
                  YOUR EMAIL
                </label>
                <input
                  id="msg-email"
                  type="email"
                  required
                  value={msgEmail}
                  onChange={(e) => setMsgEmail(e.target.value)}
                  placeholder="EMAIL@EXAMPLE.COM"
                  className="w-full border-b border-current/35 bg-transparent py-2 font-ui placeholder:text-current/40 focus:border-current focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="msg-body" className="block font-ui opacity-75">
                MESSAGE
              </label>
              <textarea
                id="msg-body"
                rows={3}
                required
                value={msgBody}
                onChange={(e) => setMsgBody(e.target.value)}
                placeholder="TELL ME ABOUT YOUR PROJECT OR COLLABORATION..."
                className="w-full resize-none border-b border-current/35 bg-transparent py-2 font-ui placeholder:text-current/40 focus:border-current focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="border border-[#000000] bg-[#000000] px-5 py-2 font-ui text-[#ffffff] hover:bg-transparent hover:text-[#000000] transition-colors cursor-pointer"
              >
                SEND MESSAGE (EMAIL) ↗
              </button>
              <a
                href={whatsappMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#000000] px-5 py-2 font-ui text-[#000000] hover:bg-[#000000] hover:text-[#ffffff] transition-colors"
              >
                SEND VIA WHATSAPP ↗
              </a>
              {msgSent && (
                <span className="font-ui opacity-80">OPENING EMAIL CLIENT...</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
