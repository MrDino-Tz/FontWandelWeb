import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import { useContent } from '../admin/store';
import { asset } from '../utils/base';

export default function Projects() {
  const { content } = useContent();
  const projects = content.projects;
  return (
    <>
      <section className="bg-linear-to-b from-teal-200 via-transparent to-white">
        <div className="mx-auto max-w-[85rem] px-4 pt-48 pb-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
              Our work
            </p>
            <h1 className="mt-3 text-4xl text-balance text-slate-800 sm:text-5xl md:text-6xl lg:text-7xl">
              {projects.heading}
            </h1>
            {projects.sub && (
              <p className="mt-8 text-lg font-medium text-pretty text-slate-700 sm:text-xl/8">
                {projects.sub}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[85rem] px-4 pb-20 sm:px-6 lg:px-8">
        {projects.items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              Projects will be added here soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.items.map((item, i) => {
              const tags = item.tags.filter((tag) => tag.trim());
              return (
                <article
                  key={`${item.title}-${i}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-md"
                >
                  {item.image ? (
                    <div className="aspect-video overflow-hidden bg-slate-100">
                      <img
                        src={asset(item.image)}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-teal-50 text-teal-700">
                      <Icon name="portfolio" className="size-10" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.category && (
                        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
                          {item.category}
                        </span>
                      )}
                      {item.client && (
                        <span className="text-xs font-medium text-slate-500">
                          {item.client}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-xl font-semibold text-slate-800">
                      {item.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag, ti) => (
                          <span
                            key={`${tag}-${ti}`}
                            className="rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {item.link?.label && item.link?.to && (
                      <div className="mt-5">
                        <Link
                          to={item.link.to}
                          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
                        >
                          {item.link.label}
                          <Icon
                            name="chevronRight"
                            className="size-4 transition group-hover/link:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {projects.cta?.label && projects.cta?.to && (
        <section className="mx-auto max-w-[85rem] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
          <div className="group relative isolate overflow-hidden rounded-3xl bg-teal-200 p-8 sm:p-12">
            <div className="svgBlock relative mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-balance text-slate-800 md:text-3xl md:leading-tight">
                Have a project in mind?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg/8 text-pretty text-slate-700">
                Tell us about your operations — we will map the right digital solution and
                walk with you from discovery to ongoing support.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  to={projects.cta.to}
                  className="inline-flex items-center justify-center rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-gold-600"
                >
                  {projects.cta.label}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
