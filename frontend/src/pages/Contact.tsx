import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon, { type IconName } from '../components/ui/Icon';
import { useContent } from '../admin/store';
import { useSupportData } from '../data/useRemote';
import { ApiError, apiSend } from '../api';

type SendStatus = 'idle' | 'sending' | 'sent' | 'error';

const supportResources: {
  icon: IconName;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: 'chatBubble',
    title: 'Raise a Case',
    description:
      'Send us your issue by email — standby personnel pick it up and resolve it as soon as possible.',
    href: '#contact-form',
  },
  {
    icon: 'articles',
    title: 'Training Guides',
    description: 'Practical guides and staff training material.',
    href: '/support/articles',
  },
  {
    icon: 'documentMagnifyingGlass',
    title: 'Documentation',
    description: 'Technical documentation and reference materials.',
    href: '/support/reference',
  },
  {
    icon: 'blankDocument',
    title: 'Whitepapers',
    description: 'In-depth reports on digital transformation topics.',
    href: '/support/whitepapers',
  },
];

export default function Contact() {
  const { content } = useContent();
  const { articles, references } = useSupportData();
  const lines = content.contact.channels.flatMap((c) => c.lines);
  const phones = lines.filter((l) => l.href.startsWith('tel:'));
  const emails = lines.filter((l) => l.href.startsWith('mailto:'));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SendStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setFeedback('');
    try {
      const res = await apiSend<{ ok: boolean; detail: string }>('POST', '/contact', {
        name,
        email,
        message,
      });
      setStatus('sent');
      setFeedback(res.detail || 'Message received — our team will get back to you.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof ApiError
          ? err.message
          : 'Could not send right now. Please email us directly.',
      );
    }
  };
  return (
    <div className="mx-auto max-w-[85rem] px-4 pt-48 pb-28 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl lg:mb-14">
        <h2 className="text-4xl text-balance text-slate-800 sm:text-5xl md:text-6xl lg:text-7xl">
          Contact us
        </h2>
        <p className="mt-1 ml-1 text-slate-600">Questions, Comments or Feedback.</p>
      </div>
      <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:gap-x-16">
        <div
          id="contact-form"
          className="mb-10 h-fit scroll-mt-32 rounded-xl bg-teal-400 p-8 md:order-2 md:mb-0"
        >
          {status === 'sent' ? (
            <div className="rounded-xl bg-white p-6 text-center">
              <p className="text-lg font-semibold text-slate-800">Message sent</p>
              <p className="mt-2 text-sm text-slate-600">{feedback}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-5 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-medium text-black hover:bg-gold-600"
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={submit}>
              <input
                required
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/40 bg-white px-3 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/40 bg-white px-3 py-2.5 text-sm"
              />
              <textarea
                id="input-message"
                required
                placeholder="Message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-white/40 bg-white px-3 py-2.5 text-sm"
              />
              {status === 'error' && (
                <p className="rounded-lg bg-white/90 px-3 py-2 text-sm font-medium text-red-600">
                  {feedback}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-lg bg-gold-500 px-6 py-2.5 font-medium text-black hover:bg-gold-600 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
        <div className="space-y-14">
          <div className="flex gap-x-5">
            <Icon name="mapPin" />
            <div className="grow">
              <h4 className="font-semibold text-slate-600">Our address:</h4>
              <address className="mt-1 text-sm text-slate-500 not-italic">
                Arusha
                <br />
                Tanzania
              </address>
            </div>
          </div>
          <div className="flex gap-x-5">
            <Icon name="mobile" className="size-6 shrink-0 text-slate-600" />
            <div className="grow">
              <h4 className="font-semibold text-slate-600">Call us:</h4>
              {phones.map((phone) => (
                <p key={phone.label}>
                  <a className="mt-1 text-sm text-slate-500 transition-colors duration-300 hover:text-slate-400 focus:text-slate-400 focus:outline-hidden" href={phone.href}>
                    {phone.label}
                  </a>
                </p>
              ))}
            </div>
          </div>
          <div className="flex gap-x-5">
            <Icon name="email" className="size-6 shrink-0 text-slate-600" />
            <div className="grow">
              <h4 className="font-semibold text-slate-600">Contact us by email:</h4>
              {emails.map((email) => (
                <p key={email.label}>
                  <a className="mt-1 text-sm text-slate-500 transition-colors duration-300 hover:text-slate-400 focus:text-slate-400 focus:outline-hidden" href={email.href}>
                    {email.label}
                  </a>
                </p>
              ))}
            </div>
          </div>
          <div className="flex gap-x-5">
            <Icon name="info" className="size-6 shrink-0 text-slate-600" />
            <div className="grow">
              <h4 className="font-semibold text-slate-600">Support center</h4>
              <p className="mt-1 text-sm text-slate-500">Raise a case, reach our helpdesk, or browse guides.</p>
              <p className="mt-2">
                <a href="#support" className="group inline-flex items-center gap-x-2 text-sm font-medium text-slate-600 hover:underline">
                  Explore support resources <Icon name="chevronRight" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <section
        id="support"
        className="mt-20 scroll-mt-32 border-t border-slate-200 pt-14 lg:mt-24"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Support Center
          </p>
          <h2 className="mt-2 text-3xl text-balance text-slate-800 sm:text-4xl">
            How can we help?
          </h2>
          <p className="mt-3 text-pretty text-slate-600">
            Raise a case, reach our helpdesk, or browse guides and documentation.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportResources.map((item) => {
            const inner = (
              <>
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                  <Icon name={item.icon} className="size-5" />
                </div>
                <h3 className="mt-4 flex items-center gap-1.5 text-base font-semibold text-slate-800 transition group-hover:text-teal-700">
                  {item.title}
                  <Icon
                    name="chevronRight"
                    className="size-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700"
                  />
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </>
            );
            const cls =
              'group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-md';
            return item.href.startsWith('#') ? (
              <a key={item.title} href={item.href} className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={item.title} to={item.href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>

        <div id="support-library" className="mt-14 scroll-mt-32">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold text-slate-800">Support library</h3>
              <p className="mt-1 text-sm text-slate-500">
                Guides and documentation to help your team get the most from your systems.
              </p>
            </div>
            <Link
              to="/support/whitepapers"
              className="group inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline"
            >
              View whitepapers
              <Icon
                name="chevronRight"
                className="size-4 transition group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h4 className="text-lg font-semibold text-slate-800">Training Guides</h4>
                <Link
                  to="/support/articles"
                  className="text-sm font-medium text-teal-700 hover:underline"
                >
                  View all guides
                </Link>
              </div>
              <div className="space-y-3">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/support/articles/${article.slug}`}
                    className="group block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-600 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h5 className="text-sm font-semibold text-slate-800 transition group-hover:text-teal-700">
                        {article.title}
                      </h5>
                      <Icon
                        name="chevronRight"
                        className="mt-0.5 size-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">
                      {article.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h4 className="text-lg font-semibold text-slate-800">Documentation</h4>
                <Link
                  to="/support/reference"
                  className="text-sm font-medium text-teal-700 hover:underline"
                >
                  View all documentation
                </Link>
              </div>
              <div className="space-y-3">
                {references.map((reference) => (
                  <Link
                    key={reference.slug}
                    to={`/support/reference/${reference.slug}`}
                    className="group block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-600 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h5 className="text-sm font-semibold text-slate-800 transition group-hover:text-teal-700">
                        {reference.title}
                      </h5>
                      <Icon
                        name="chevronRight"
                        className="mt-0.5 size-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">
                      {reference.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
