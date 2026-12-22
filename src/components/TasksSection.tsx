import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { taskImages } from '@/data/siteImages';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const TasksSection: React.FC = () => {
  const { t } = useLanguage();

  const panels = [
    { key: 'private', image: taskImages.private, title: t('tasks.privateTitle'), desc: t('tasks.privateDesc') },
    { key: 'projects', image: taskImages.projects, title: t('tasks.projectTitle'), desc: t('tasks.projectDesc') },
  ];

  return (
    <section className="pb-14 md:pb-28 lg:pb-32">
      <div className="container-site">
        <SectionHeading eyebrow={t('tasks.eyebrow')} title={t('tasks.title')} />

        <div className="mt-10 flex flex-col gap-4 md:mt-14 md:h-[34rem] md:flex-row md:gap-5">
          {panels.map((panel, i) => (
            <Reveal
              key={panel.key}
              variant="slats"
              delay={i * 140}
              className={cn('task-panel min-w-0', i === 0 && 'task-panel-lead')}
            >
              <Link
                to="/solutions"
                className="group relative isolate flex h-full min-h-[19rem] flex-col justify-end overflow-hidden rounded-sm p-6 text-white md:p-9"
              >
                <img
                  src={panel.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform [transition-duration:1400ms] ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 scrim-bottom" />
                <h3 className="display-3 max-w-md">{panel.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/80">{panel.desc}</p>
                <span className="link-arrow mt-5 self-start text-white">
                  {t('tasks.learnMore')} <ArrowRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TasksSection;
