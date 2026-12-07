import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ExternalLink, Heart, Menu, X } from 'lucide-react'
import { config } from './config'

const navigation = [
  { to: '/about', label: 'О проекте' },
  { to: '/projects', label: 'Проекты' },
  { to: '/contact', label: 'Контакты' },
]

const projects = [
  { slug: 'focusboard', name: 'Focusboard', kind: 'Инструмент для планирования', description: 'Концепция рабочего пространства, где список задач не отвлекает от самой работы.', stack: ['React', 'TypeScript'], status: 'Демо-концепция' },
  { slug: 'signal-ui', name: 'Signal UI', kind: 'Библиотека интерфейсов', description: 'Концепция набора компонентов для интерфейсов с ясной структурой и доступными состояниями.', stack: ['React', 'CSS'], status: 'Демо-концепция' },
  { slug: 'tiny-metrics', name: 'Tiny Metrics', kind: 'Панель данных', description: 'Концепция компактного обзора показателей: только данные, нужные для следующего решения.', stack: ['TypeScript', 'API'], status: 'Демо-концепция' },
]

const upcoming = [
  { path: 'blog', title: 'Блог', description: 'Заметки о разработке и решениях, которые стоят за интерфейсом.' },
  { path: 'updates', title: 'Обновления', description: 'Изменения DEVSPACE и новые материалы о проектах.' },
  { path: 'roadmap', title: 'Дорожная карта', description: 'Планы развития DEVSPACE появятся здесь.' },
  { path: 'faq', title: 'Частые вопросы', description: 'Ответы на вопросы о проектах и связи.' },
]

const documentLinks = [
  { path: 'privacy', title: 'Конфиденциальность' },
  { path: 'terms', title: 'Условия использования' },
  { path: 'cookies', title: 'Cookie' },
]

const operatorContactNotice = 'Реквизиты оператора и контактный email на сайте не опубликованы. Форма на странице контактов подготовит письмо в почтовом приложении, когда будет настроен адрес для VITE_CONTACT_EMAIL.'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location])

  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link className="wordmark" to="/" aria-label="DEVSPACE: главная">
          DEVSPACE
        </Link>
        <button className="menu-toggle" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Основная навигация">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'site-nav__link is-active' : 'site-nav__link'}>{item.label}</NavLink>)}
          <Link className="site-nav__support" to="/support">Поддержать проект <ArrowUpRight size={14} /></Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__main">
          <div className="site-footer__about">
            <Link className="wordmark" to="/">DEVSPACE</Link>
            <p>Независимая разработка веб-продуктов и интерфейсов.</p>
          </div>
          <div className="site-footer__column">
            <h2>Разделы</h2>
            <Link to="/about">О проекте</Link><Link to="/projects">Проекты</Link><Link to="/contact">Контакты</Link><Link to="/support">Поддержать</Link>
          </div>
          <div className="site-footer__column">
            <h2>Документы</h2>
            {documentLinks.map((item) => <Link key={item.path} to={`/${item.path}`}>{item.title}</Link>)}
          </div>
        </div>
        <div className="site-footer__bottom"><span>Год {new Date().getFullYear()}</span><Link to="/contact">Написать автору <ArrowUpRight size={13} /></Link></div>
      </div>
    </footer>
  )
}

function PageIntro({ title, description }: { title: ReactNode; description: string }) {
  return (
    <section className="page-intro shell">
      <h1>{title}</h1>
      <p className="page-intro__description">{description}</p>
    </section>
  )
}

function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children}<ArrowUpRight size={15} /></Link>
}

function ProjectRow({ project }: { project: typeof projects[number] }) {
  return (
    <article className="project-row">
      <div className="project-row__copy">
        <p className="project-row__kind">{project.kind}</p>
        <h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="project-row__end"><span>{project.status}</span><Link aria-label={`Подробнее о проекте ${project.name}`} to={`/projects/${project.slug}`}><ArrowUpRight size={17} /></Link></div>
    </article>
  )
}

function Home() {
  return (
    <main>
      <section className="hero shell">
        <div className="hero__topline"><span>Разработка веб-продуктов</span></div>
        <div className="hero__body">
          <div className="hero__copy">
            <h1>Веб-продукты,<br />которые решают<br /><span>понятные задачи.</span></h1>
            <p>Проектирую и собираю цифровые инструменты, от первой схемы до рабочего интерфейса.</p>
            <div className="hero__actions"><Link className="button" to="/projects">Смотреть проекты <ArrowRight size={16} /></Link><Link className="quiet-link" to="/contact">Связаться <ArrowUpRight size={14} /></Link></div>
          </div>
          <div className="hero-mark" aria-label="DEVSPACE, независимая разработка веб-продуктов">
            <span className="hero-mark__top">Персональное пространство разработчика</span><span className="hero-mark__letters">Dev<br />Space</span><span className="hero-mark__base">Веб-продукты<br />и интерфейсы</span>
          </div>
        </div>
        <a className="hero__scroll" href="#work">К проектам <ArrowDownRight size={16} /></a>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
      <div className="section-heading"><div><h2>Идеи в разработке</h2></div><p>Здесь собраны концепции для цифровых инструментов. Они показывают направление, а не опубликованные кейсы.</p></div>
          <div className="project-list">{projects.map((project) => <ProjectRow key={project.slug} project={project} />)}</div>
          <div className="section-end"><span>Все примеры помечены как демо-концепции</span><TextLink to="/projects">Открыть каталог</TextLink></div>
        </div>
      </section>

      <section className="approach-section shell">
        <div className="section-heading section-heading--compact"><div><h2>Сначала задача.<br />Потом интерфейс.</h2></div></div>
        <div className="approach-copy"><p className="approach-copy__lead">В хорошей разработке каждое решение можно объяснить: зачем этот экран, что человеку нужно сделать и какая часть системы за это отвечает.</p><div className="approach-steps"><p><span>01</span> Разобрать контекст и ограничения</p><p><span>02</span> Продумать структуру и состояния</p><p><span>03</span> Собрать интерфейс и проверить на разных экранах</p></div><TextLink to="/about">О проекте</TextLink></div>
      </section>

      <section className="build-map shell" aria-labelledby="build-map-title">
        <div className="build-map__heading"><h2 id="build-map-title">Как идея становится интерфейсом</h2><p>Четыре части одного рабочего процесса.</p></div>
        <figure className="build-map__figure">
          <svg className="build-map__route" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M40 40 H960"/><path d="m940 28 20 12-20 12"/></svg>
          <ol><li><span>01</span><b>Задача</b><small>Понять контекст</small></li><li><span>02</span><b>Сценарий</b><small>Продумать шаги</small></li><li><span>03</span><b>Интерфейс</b><small>Собрать структуру</small></li><li><span>04</span><b>Реализация</b><small>Написать и проверить код</small></li></ol>
          <figcaption>Схема разработки цифрового продукта.</figcaption>
        </figure>
      </section>

      <section className="stack-section">
        <div className="shell stack-section__inner"><div><h2>Технологии</h2></div><p className="stack-section__description">Стек подбирается под задачу. В текущей основе React и TypeScript для интерфейса, Vite для сборки.</p><div className="stack-list"><span>React</span><span>TypeScript</span><span>Vite</span><span>html / css</span><span>Git</span></div></div>
      </section>

      <section className="support-strip shell"><div><h2>Помогите проекту<br />развиваться.</h2><p>Добровольная поддержка помогает уделять больше времени новым идеям и разработке проекта.</p></div><Link className="button button--outline" to="/support">О поддержке <ArrowUpRight size={16} /></Link></section>

      <section className="contact-strip"><div className="shell contact-strip__inner"><p>Есть идея для инструмента?</p><Link to="/contact">Обсудить её <ArrowUpRight size={16} /></Link></div></section>
    </main>
  )
}

function About() {
  return (
    <main>
      <PageIntro title={<>DEVSPACE: место,<br />где идеи становятся<br />инструментами.</>} description="Персональное пространство независимой разработки. Здесь появляются веб-продукты и концепции для задач, которым нужен удобный цифровой инструмент." />
      <section className="about-body shell">
        <h2 className="about-body__label">Как устроена работа</h2>
        <div className="about-body__content"><p className="about-body__lead">Работа начинается с конкретного вопроса: кто будет пользоваться продуктом и что ему нужно сделать?</p><p>Дальше идут сценарии, структура, интерфейс и код. Решения остаются достаточно простыми, чтобы их можно было проверить, объяснить и продолжить развивать.</p><p>Это независимый проект. Здесь не публикуются выдуманные клиенты, результаты или отзывы; проекты с неготовой реализацией обозначены как концепции.</p><div className="about-rule-list"><p><Check size={16} /> Ясные задачи и короткие пользовательские пути</p><p><Check size={16} /> Адаптивная вёрстка и доступные состояния</p><p><Check size={16} /> Понятная основа для дальнейшей разработки</p></div><TextLink to="/projects">Посмотреть концепции</TextLink></div>
      </section>
      <section className="about-note"><div className="shell"><p>Направление</p><h2>Веб-разработка<br />и проектирование интерфейсов.</h2><p className="about-note__foot">Текущий стек и подход описаны на этом сайте; биографические сведения и история работы не добавлены, потому что их нет в предоставленных данных.</p></div></section>
    </main>
  )
}

function Projects() {
  return <main><PageIntro title={<>Проекты и<br />концепции.</>} description="Примеры направлений, которые развиваются в DEVSPACE. Каждый проект в каталоге явно обозначен как демо-концепция." /><section className="catalog shell"><div className="catalog__header"><span>Название и задача</span><span>Состояние</span></div><div className="project-list">{projects.map((project) => <ProjectRow key={project.slug} project={project} />)}</div><p className="catalog__note">Имена, описания и технологические метки: демонстрационные материалы этого портфолио.</p></section></main>
}

function ProjectDetail() {
  const { slug = '' } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFound />
  return <main><PageIntro title={<>{project.name}<span className="title-period">.</span></>} description={project.description} /><section className="detail shell"><div className="detail__specimen"><span>{project.name}</span><small>Демо-концепция</small></div><div className="detail__copy"><p className="detail__status">{project.status}</p><h2>О концепции</h2><p>{project.description} Это демонстрационная концепция, подготовленная для портфолио; она не представлена как опубликованный сервис.</p><h3>Технологическое направление</h3><div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><TextLink to="/projects">Вернуться к каталогу</TextLink></div></section></main>
}

function Contact() {
  const [message, setMessage] = useState('')
  const [prepared, setPrepared] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    if (!config.email) { setMessage('Форма не настроена: укажите VITE_CONTACT_EMAIL в файле .env.'); return }
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(`Имя: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`
    setPrepared(true)
  }
  return <main><PageIntro title={<>Есть задача?<br />Напишите.</>} description="Расскажите, какой инструмент или интерфейс хотите сделать. Форма подготовит письмо в вашем почтовом приложении." /><section className="contact-page shell"><div className="contact-page__intro"><h2>Письмо автору DEVSPACE</h2><p>{config.email || 'Контактный адрес пока не настроен.'}</p><p>Сообщение не отправляется через сайт: оно откроется как черновик письма на вашем устройстве.</p></div><form className="contact-form" onSubmit={submit}><div className="contact-form__row"><label>Ваше имя<input name="name" autoComplete="name" placeholder="Как к вам обращаться" required maxLength={100} /></label><label>Ваш email<input type="email" name="email" autoComplete="email" placeholder="name@example.com" required maxLength={254} /></label></div><label>Тема<input name="subject" placeholder="О чём письмо" required maxLength={150} /></label><label>Сообщение<textarea name="message" placeholder="Опишите задачу или вопрос" rows={5} required maxLength={5000} /></label><label className="consent"><input type="checkbox" required /><span>Я ознакомился(лась) с <Link to="/privacy">политикой конфиденциальности</Link> и согласен(на) на обработку данных, указанных в письме.</span></label>{message && <p className="form-message form-message--error" role="alert">{message}</p>}{prepared && <p className="form-message" role="status">Почтовое приложение открылось с подготовленным письмом. Отправьте его, чтобы связаться.</p>}<button className="button" type="submit">Подготовить письмо <ArrowRight size={16} /></button></form></section></main>
}

function Support() {
  return <main><PageIntro title={<>Независимый проект<br />можно поддержать.</>} description="DEVSPACE развивается благодаря времени, идеям и поддержке заинтересованных людей. Взнос добровольный и не связан с покупкой товара или гарантированной услугой." /><section className="support-page shell"><div className="support-page__note"><Heart size={22} /><h2>На дальнейшую разработку</h2><p>Поддержка помогает выделять время на новые идеи, разработку инструментов и улучшение проекта. Вознаграждения не обещаются.</p></div><div className="payment-list"><a className="payment-link" href={config.donatePayUrl} target="_blank" rel="noreferrer"><span className="payment-link__brand"><img className="payment-logo payment-logo--donatepay" src="/donatepay-logo.svg" alt="Логотип DonatePay" /><span><b>DonatePay</b><small>Страница пожертвования</small></span></span><span className="payment-link__action">Открыть страницу <ExternalLink size={15} /></span></a><div className="payment-link payment-link--soon"><span className="payment-link__brand"><img className="payment-logo payment-logo--cloud" src="/cloudpayments-logo.svg" alt="Логотип CloudPayments" /><span><b>CloudPayments</b><small>Скоро, Т‑Банк</small></span></span><span className="payment-link__action">Скоро</span></div><p className="payment-list__terms">Перевод на DonatePay обрабатывается сторонним сервисом и подпадает под его условия. Поддержка не даёт права на товар или услугу.</p></div></section></main>
}

function UpcomingPage({ page }: { page: typeof upcoming[number] }) {
  return <main><PageIntro title={<>{page.title}<span className="title-period">.</span></>} description={page.description} /><section className="upcoming shell"><p>Скоро</p><div><h2>Материалы для этого раздела ещё не опубликованы.</h2><Link className="button button--outline" to="/projects">Посмотреть проекты <ArrowRight size={15} /></Link></div></section></main>
}

const legalDocuments = {
  privacy: {
    title: 'Политика конфиденциальности',
    intro: 'Редактируемый шаблон о данных, которые могут обрабатываться при использовании DEVSPACE. Перед публикацией заполните сведения оператора и проверьте текст по фактическому процессу.',
    sections: [
      ['1. Общие положения', 'Документ относится к сайту DEVSPACE. Сведения об операторе и его адресе на сайте не опубликованы. При обработке данных оператор обязан учитывать применимое законодательство, включая Федеральный закон РФ № 152-ФЗ «О персональных данных», если он применим.'],
      ['2. Какие данные обрабатываются', 'Сайт не передаёт поля формы на сервер. Если посетитель создаёт письмо через своё почтовое приложение, оператор может получить имя, адрес электронной почты, тему и содержание сообщения. Хостинг-провайдер может обрабатывать технические данные запросов согласно своей конфигурации; перед публикацией укажите его фактическую роль и условия.'],
      ['3. Цели обработки', 'Ответ на обращение, обсуждение запроса пользователя, поддержание безопасности и работоспособности сайта.'],
      ['4. Правовые основания', 'Обращение используется для подготовки ответа. Основание обработки и способ получения согласия следует определить с учётом фактического процесса и применимого законодательства.'],
      ['5. Сроки хранения', 'Переписка хранится столько, сколько необходимо для ответа и взаимодействия, либо в течение установленного законом срока. Оператору необходимо установить срок удаления и указать его здесь.'],
      ['6. Сторонние сервисы', 'Сайт размещается у выбранного владельцем хостинг-провайдера. Ссылка поддержки ведёт на DonatePay; платёж обрабатывает эта платформа на своих условиях. Аналитические инструменты и рекламные трекеры в текущей конфигурации не подключены.'],
      ['7. Защита данных', 'Оператор применяет разумные организационные и технические меры к данным, которыми располагает в рамках работы сайта и переписки.'],
      ['8. Права пользователей', 'Для запроса о своих данных, их исправления или удаления, а также отзыва согласия, когда он применим, можно обратиться по контактному адресу оператора. Права определяются применимым законодательством.'],
      ['9. Контакты оператора', operatorContactNotice],
    ],
  },
  terms: {
    title: 'Условия использования',
    intro: 'Редактируемый шаблон условий использования DEVSPACE. Перед публикацией заполните сведения оператора и проверьте условия для фактической работы сайта.',
    sections: [
      ['1. Общие положения', 'Настоящие условия относятся к сайту DEVSPACE. Сведения об администраторе сайта на этой странице не опубликованы. Условия применяются при использовании сайта в пределах, допускаемых законом.'],
      ['2. Назначение DEVSPACE', 'Сайт представляет независимый проект, портфолио и информационные материалы. Демонстрационные концепции помечены соответствующим статусом.'],
      ['3. Правила использования', 'Используйте Сайт законно, соблюдайте права других лиц и не вмешивайтесь в работу Сайта и его инфраструктуры.'],
      ['4. Интеллектуальная собственность', 'Материалы принадлежат их правообладателям. Копирование, распространение или коммерческое использование регулируются применимым законодательством и условиями правообладателя.'],
      ['5. Ответственность', 'Материалы размещаются в информационных целях. Оператор стремится поддерживать их актуальность, но не гарантирует бесперебойную работу Сайта или соответствие материалов конкретным ожиданиям. Этот раздел действует только в пределах, допускаемых законом.'],
      ['6. Сторонние ресурсы', 'Сайт может ссылаться на сторонние ресурсы, включая DonatePay. Их содержимое, обработка данных и условия использования определяются соответствующими сервисами.'],
      ['7. Добровольная поддержка', 'Поддержка проекта добровольна, не является покупкой товара или оплатой гарантированной услуги и не предполагает вознаграждений, если они отдельно не указаны. Перевод обрабатывается сторонним сервисом на его условиях.'],
      ['8. Изменение условий', 'Оператор может обновлять условия по мере развития Сайта. Актуальная редакция размещается на этой странице с даты публикации.'],
      ['9. Контакты', operatorContactNotice],
    ],
  },
  cookies: {
    title: 'Политика cookie',
    intro: 'Как DEVSPACE использует cookie и похожие технологии. Текущая конфигурация не подключает аналитические или рекламные системы.',
    sections: [
      ['1. Что такое cookie', 'Cookie: небольшие данные, которые сайт или сторонний сервис может сохранять в браузере для работы отдельных функций.'],
      ['2. Технические cookie', 'Текущая версия DEVSPACE не устанавливает собственные cookie для аналитики или рекламы. Браузер и хостинг могут обрабатывать технические данные в соответствии со своими настройками.'],
      ['3. Аналитика и внешние сервисы', 'Аналитические инструменты не подключены. При переходе на DonatePay или другой внешний ресурс применяются правила этого сервиса.'],
      ['4. Управление настройками', 'Посетитель может просматривать, блокировать или удалять cookie с помощью настроек браузера. Отключение технических cookie может повлиять на работу сайтов и сторонних ресурсов.'],
      ['5. Изменение политики', 'Если на Сайт добавят аналитику или другие технологии cookie, эту политику нужно обновить и при необходимости предоставить управление согласием до их использования.'],
      ['6. Контакты', operatorContactNotice],
    ],
  },
} as const

function LegalPage({ kind }: { kind: keyof typeof legalDocuments }) {
  const document = legalDocuments[kind]
  return <main><PageIntro title={<>{document.title}<span className="title-period">.</span></>} description={document.intro} /><article className="legal-page shell"><aside className="legal-page__nav"><p>Документы</p>{documentLinks.map((item) => <Link className={item.path === kind ? 'is-current' : ''} key={item.path} to={`/${item.path}`}>{item.title}</Link>)}</aside><div className="legal-page__body">{document.sections.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}<p className="legal-page__notice">Шаблон не является юридическим заключением. Перед публикацией внесите реальные реквизиты и проверьте содержание с учётом фактической обработки данных.</p></div></article></main>
}

function NotFound() {
  return <main><PageIntro title={<>Такой страницы<br />здесь нет.</>} description="Возможно, адрес изменился. Вернитесь к каталогу или на главную." /><div className="shell not-found"><Link className="button" to="/">На главную <ArrowRight size={16} /></Link></div></main>
}

function PageRoutes() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const routes: Record<string, string> = {
      '/': 'DEVSPACE: веб-продукты и интерфейсы', '/about': 'О проекте: DEVSPACE', '/projects': 'Проекты: DEVSPACE', '/contact': 'Контакты: DEVSPACE', '/support': 'Поддержка: DEVSPACE', '/privacy': 'Политика конфиденциальности: DEVSPACE', '/terms': 'Условия использования: DEVSPACE', '/cookies': 'Политика cookie: DEVSPACE',
    }
    const extra = upcoming.find((item) => item.path === location.pathname.slice(1))
    document.title = routes[location.pathname] || (extra ? `${extra.title}: DEVSPACE` : 'DEVSPACE')
    document.querySelector('meta[name="description"]')?.setAttribute('content', document.title)
  }, [location])
  return <Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="/contact" element={<Contact />} /><Route path="/support" element={<Support />} />
    <Route path="/privacy" element={<LegalPage kind="privacy" />} /><Route path="/terms" element={<LegalPage kind="terms" />} /><Route path="/cookies" element={<LegalPage kind="cookies" />} />
    {upcoming.map((page) => <Route key={page.path} path={`/${page.path}`} element={<UpcomingPage page={page} />} />)}<Route path="*" element={<NotFound />} />
  </Routes>
}

export default function App() {
  return <><Header /><PageRoutes /><Footer /></>
}
