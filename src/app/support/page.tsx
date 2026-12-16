'use client';

import Link from 'next/link';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';
import { useBodyScroll } from '@/components/site/useBodyScroll';
import s from '@/components/site/Site.module.css';
import support from './Support.module.css';

const supportFeatures = [
  {
    icon: 'fas fa-bell',
    title: 'Unread conversation cues',
    text: 'Visitor cards with unread messages are highlighted and show a clear unread count. The cue clears when the thread is opened or answered.',
  },
  {
    icon: 'fas fa-pen-nib',
    title: 'Live visitor drafts',
    text: 'See what a visitor is typing in a dashed Draft bubble before they press send. Draft text travels only from the widget to support, never from support to the visitor.',
  },
  {
    icon: 'fas fa-ellipsis-h',
    title: 'Typing and presence',
    text: 'Know who is online, away, typing, or viewing the widget. Live presence updates help you pick the right conversation first.',
  },
  {
    icon: 'fas fa-paper-plane',
    title: 'Rich live replies',
    text: 'Reply with text, images, video, voice notes, and files up to 50 MB without leaving the visitor workspace.',
  },
  {
    icon: 'fas fa-comment-alt',
    title: 'Canned replies',
    text: 'Save common answers and insert them in one click, then edit before sending for a personal response.',
  },
  {
    icon: 'fas fa-robot',
    title: 'Offline auto-reply',
    text: 'When no support agent is online, Chatr sends an auto-reply you control so visitors know when to expect an answer. Turn it on or off and edit the message from Live Visitors.',
  },
  {
    icon: 'fas fa-id-card',
    title: 'Ask for details',
    text: 'Request a visitor name, email address, or phone number inside the widget when you need to follow up.',
  },
  {
    icon: 'fas fa-check-double',
    title: 'Delivery and read states',
    text: 'Support replies show sent, delivered, and read states as the visitor sees them in the widget.',
  },
  {
    icon: 'fas fa-history',
    title: 'Persistent history',
    text: 'Keep the full conversation, visitor notes, and browsing journey together. Returning visitors resume the same thread.',
  },
  {
    icon: 'fas fa-sliders-h',
    title: 'Notification controls',
    text: 'Manage visitor alerts in Chatr Settings. Turn on browser push alerts on phone or desktop, or use native notifications in the macOS app.',
  },
];

const workflowSteps = [
  {
    number: '01',
    title: 'Visitor arrives',
    text: 'The widget starts an anonymous session and records the current page, entry page, referrer, campaign, device, and approximate location.',
  },
  {
    number: '02',
    title: 'Conversation starts',
    text: 'The visitor sends a first message. Their thread appears in Live Visitors with their page journey and details beside it.',
  },
  {
    number: '03',
    title: 'Support replies live',
    text: 'Type a reply, use a canned answer, attach a file, or ask for contact details. The visitor sees your message instantly.',
  },
  {
    number: '04',
    title: 'Nothing gets missed',
    text: 'Unread cards stay highlighted while a thread needs action. Offline auto-replies cover visitors when no one is online, and browser push alerts and native macOS notifications reach you when you are in another app.',
  },
];

export default function SupportPage() {
  useBodyScroll();
  return (
    <div className={s.page}>
      <SiteNav />
      <main id="main-content">
        <section className={s.heroSection}>
          <div className={s.heroGradient} aria-hidden="true" />
          <div className={s.heroInner}>
            <span className={s.heroTag}>Chatr Support Platform</span>
            <h1 className={s.heroH1}>
              Everything you need to{' '}
              <span className={s.accent}>run live support</span>
            </h1>
            <p className={s.heroP}>
              Chatr is more than a chat widget. It is a complete support workspace with live
              visitor intelligence, real-time replies, visitor draft previews, unread thread
              cues, mobile support, offline auto-replies, browser push notifications, native macOS
              notifications, and full ownership of your data. Install it as a PWA and keep live visitors in reach.
            </p>
            <div className={s.heroCtas}>
              <Link href="/widget" className={s.btnPrimary}>
                <i className="fas fa-comment-dots" aria-hidden="true" /> See the Support Widget
              </Link>
              <Link href="/contact" className={s.btnSecondary}>
                <i className="fab fa-apple" aria-hidden="true" /> Build a macOS App
              </Link>
            </div>
          </div>
        </section>

        <div className={s.section}>
          <div className={s.statsRow}>
            <div className={s.statBox}>
              <div className={s.statVal}>£0</div>
              <div className={s.statLbl}>Per support seat</div>
            </div>
            <div className={s.statBox}>
              <div className={s.statVal}>1</div>
              <div className={s.statLbl}>Script tag to install</div>
            </div>
            <div className={s.statBox}>
              <div className={s.statVal}>Live</div>
              <div className={s.statLbl}>Visitor context and drafts</div>
            </div>
            <div className={s.statBox}>
              <div className={s.statVal}>PWA + macOS</div>
              <div className={s.statLbl}>Installable app notifications</div>
            </div>
          </div>
        </div>

        <div className={s.sectionAlt}>
          <div className={s.section}>
            <div className={s.sectionCenter}>
              <p className={s.sectionTag}>Live visitor intelligence</p>
              <h2 className={s.sectionH2}>See the person behind the message.</h2>
              <p className={`${s.sectionP} ${s.sectionPCenter}`}>
                Every visitor card brings the conversation and the context together. You can see
                what someone is viewing, where they came from, what device they use, and whether
                they are online — before you reply.
              </p>
            </div>

            <div className={s.grid3}>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconBlue}`}>
                  <i className="fas fa-users" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Live visitor list</div>
                <div className={s.cardText}>
                  Online, away, and offline states. Active visitors, page views, chats started,
                  conversion rate, and messages sent appear in one metrics bar.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconPurple}`}>
                  <i className="fas fa-route" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Browsing journey</div>
                <div className={s.cardText}>
                  Current page, entry page, referrer, campaign tags, and a full page journey show
                  how the visitor found you and what they explored.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconGreen}`}>
                  <i className="fas fa-location-dot" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Device and location</div>
                <div className={s.cardText}>
                  Browser, operating system, screen size, language, timezone, IP address, network,
                  and approximate location help you understand the visitor.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconOrange}`}>
                  <i className="fas fa-id-badge" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Anonymous to known</div>
                <div className={s.cardText}>
                  Visitors can start without an account. Ask for details inside the widget when
                  you need a name, email address, or phone number.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconRed}`}>
                  <i className="fas fa-clock-rotate-left" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Returning visitors</div>
                <div className={s.cardText}>
                  Repeat visits are grouped into one visitor record so you keep the same history
                  and conversation across sessions.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconSlate}`}>
                  <i className="fas fa-chart-line" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Support activity</div>
                <div className={s.cardText}>
                  Engagement events and message history sit beside the chat, giving you a timeline
                  of what the visitor did before and during the conversation.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.section}>
          <div className={s.sectionCenter}>
            <p className={s.sectionTag}>The workspace</p>
            <h2 className={s.sectionH2}>One screen for context, chat, and action.</h2>
            <p className={`${s.sectionP} ${s.sectionPCenter}`}>
              Live Visitors keeps the visitor list, their details, and the conversation in view at
              the same time. Unread cards are highlighted so the next thread to answer is obvious.
            </p>
          </div>

          <div className={support.workspace} aria-label="Chatr Live Visitors workspace preview">
            <div className={support.workspaceHeader}>
              <span className={support.windowDots} aria-hidden="true">
                <i /><i /><i />
              </span>
              <strong>Live Visitors</strong>
              <span className={support.livePill}><i /> Live</span>
            </div>
            <div className={support.workspaceGrid}>
              <div className={support.column}>
                <div className={support.columnLabel}>ACTIVE VISITORS</div>
                <div className={`${support.visitorCard} ${support.visitorUnread}`}>
                  <div className={support.visitorTop}>
                    <strong>Sarah</strong>
                    <span className={support.unreadPill}>2 unread</span>
                  </div>
                  <div className={support.visitorMeta}>
                    <span className={support.online}>● Online</span> · /pricing
                  </div>
                  <div className={support.visitorPreview}>Hi, I need help with billing</div>
                </div>
                <div className={support.visitorCard}>
                  <div className={support.visitorTop}>
                    <strong>Anonymous visitor</strong>
                    <span className={support.visitorCount}>5</span>
                  </div>
                  <div className={support.visitorMeta}>● Online · /docs</div>
                  <div className={support.visitorPreview}>3 pages viewed</div>
                </div>
                <div className={support.visitorCard}>
                  <div className={support.visitorTop}>
                    <strong>Returning visitor</strong>
                  </div>
                  <div className={support.visitorMeta}>● Away · /widget</div>
                  <div className={support.visitorPreview}>12 pages viewed</div>
                </div>
              </div>

              <div className={support.column}>
                <div className={support.columnLabel}>VISITOR DETAILS</div>
                <h3 className={support.detailHeading}>Sarah</h3>
                <div className={support.detailRow}>
                  <span>Current page</span>
                  <strong>chatr-app.online/pricing</strong>
                </div>
                <div className={support.detailRow}>
                  <span>Journey</span>
                  <strong>Home → Features → Pricing</strong>
                </div>
                <div className={support.detailRow}>
                  <span>Device</span>
                  <strong>Safari · macOS</strong>
                </div>
                <div className={support.detailRow}>
                  <span>Location</span>
                  <strong>Warwick, England</strong>
                </div>
                <div className={support.detailRow}>
                  <span>Visitor</span>
                  <strong>Returning · 3 visits</strong>
                </div>
              </div>

              <div className={support.chatColumn}>
                <div className={support.columnLabel}>LIVE CHAT</div>
                <div className={support.chatThread}>
                  <div className={`${support.chatBubble} ${support.chatGuest}`}>
                    <span>Sarah</span>
                    Can you tell me more about your plans?
                  </div>
                  <div className={`${support.chatBubble} ${support.chatAgent}`}>
                    <span>Support</span>
                    Of course — what would you like to know?
                  </div>
                  <div className={`${support.chatBubble} ${support.chatGuest}`}>
                    <span>Sarah</span>
                    Does it include live visitor tracking?
                  </div>
                  <div className={`${support.chatBubble} ${support.draftBubble}`}>
                    <span>Draft</span>
                    And can we get notified on our Macs when a new visitor arrives
                  </div>
                </div>
                <div className={support.composer}>
                  <span>Type a reply…</span>
                  <button type="button" tabIndex={-1} aria-hidden="true"><i className="fas fa-paper-plane" /></button>
                </div>
              </div>
            </div>
          </div>
          <p className={s.screenshotCaption}>
            Live Visitors preview — unread cards, browsing context, the live chat, and the visitor&rsquo;s
            draft bubble before they send.
          </p>
        </div>

        <div className={s.sectionAlt}>
          <div className={s.section}>
            <div className={s.sectionCenter}>
              <p className={s.sectionTag}>Support on every screen</p>
              <h2 className={s.sectionH2}>Answer visitors from your phone or your desk.</h2>
              <p className={`${s.sectionP} ${s.sectionPCenter}`}>
                Chatr works on mobile and desktop. Open Live Visitors on your phone, get push
                alerts when a new visitor arrives, and install Chatr as a PWA so it opens like an app.
              </p>
            </div>

            <div className={s.grid3}>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconBlue}`}>
                  <i className="fas fa-mobile-alt" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Mobile compatible workspace</div>
                <div className={s.cardText}>
                  Live Visitors fits phones and tablets. Tap a visitor to open the chat, use the
                  back arrow to return to the list, and open visitor details in one tap.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconOrange}`}>
                  <i className="fas fa-bell" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Visitor notifications</div>
                <div className={s.cardText}>
                  Turn on browser push notifications in Chatr Settings and get an alert when a new
                  visitor arrives, even when the Chatr tab is closed. Tap the alert to open that visitor.
                </div>
              </div>
              <div className={s.card}>
                <div className={`${s.cardIcon} ${s.iconGreen}`}>
                  <i className="fas fa-download" aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>Install as a PWA</div>
                <div className={s.cardText}>
                  Install Chatr from your browser on iPhone, iPad, Android, or desktop. It opens in
                  its own window without an app store. On iPhone and iPad, add Chatr to your Home
                  Screen and open it there to enable push notifications.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.section}>
          <div className={s.sectionCenter}>
                        <p className={s.sectionTag}>Built for fast replies</p>
            <h2 className={s.sectionH2}>Reply with context, not guesswork.</h2>
            <p className={`${s.sectionP} ${s.sectionPCenter}`}>
              Small details make live support feel personal. Chatr gives your team live signals,
              clear priorities, and quick tools in the same workspace.
            </p>
          </div>

          <div className={s.grid3}>
            {supportFeatures.map((feature) => (
              <div className={s.card} key={feature.title}>
                <div className={`${s.cardIcon} ${s.iconBlue}`}>
                  <i className={feature.icon} aria-hidden="true" />
                </div>
                <div className={s.cardTitle}>{feature.title}</div>
                <div className={s.cardText}>{feature.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={s.section}>
          <div className={s.sectionCenter}>
            <p className={s.sectionTag}>How it works</p>
            <h2 className={s.sectionH2}>From first visit to resolved conversation.</h2>
            <p className={`${s.sectionP} ${s.sectionPCenter}`}>
              One workflow connects the widget on your website to the support workspace and the
              alerts that reach your team.
            </p>
          </div>

          <div className={s.grid4}>
            {workflowSteps.map((step) => (
              <div className={s.card} key={step.number}>
                <div className={support.stepNumber}>{step.number}</div>
                <div className={s.cardTitle}>{step.title}</div>
                <div className={s.cardText}>{step.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={s.sectionAlt}>
          <div className={s.section}>
            <div className={s.grid2}>
              <div>
                <p className={s.sectionTag}>Native macOS app</p>
                <h2 className={s.sectionH2}>We can build a macOS app around your support desk.</h2>
                <p className={s.sectionP}>
                  Chatr already includes a native macOS app. It opens your support workspace in its
                  own desktop window and connects to macOS Notification Center. New visitor
                  messages and new live visitors trigger native alerts with sound, and the Dock
                  badge tracks unseen visitors until you open Live Visitors.
                </p>
                <p className={`${s.sectionP} ${support.macCopy}`}>
                  We can also build a branded macOS app for your team, with your name, icon, and
                  the notification flow that fits how you work. Clicking a notification can take
                  an agent straight to the visitor thread, ready to reply.
                </p>
                <ul className={s.checkList}>
                  <li><i className="fas fa-check" aria-hidden="true" /> Native notifications for messages and new live visitors</li>
                  <li><i className="fas fa-check" aria-hidden="true" /> Dock badge count for unseen visitors</li>
                  <li><i className="fas fa-check" aria-hidden="true" /> Click a notification to open that visitor conversation</li>
                  <li><i className="fas fa-check" aria-hidden="true" /> Dedicated macOS window built with Swift and WebKit</li>
                  <li><i className="fas fa-check" aria-hidden="true" /> Alert controls and permission status in Chatr Settings</li>
                  <li><i className="fas fa-check" aria-hidden="true" /> Browser push and installable PWA notifications also work without the desktop app</li>
                </ul>
                <div className={`${s.heroCtas} ${support.macActions}`}>
                  <Link href="/contact" className={s.btnPrimary}>
                    <i className="fab fa-apple" aria-hidden="true" /> Discuss a macOS App
                  </Link>
                  <Link href="/widget" className={s.btnSecondary}>
                    <i className="fas fa-comment-dots" aria-hidden="true" /> See the Support Widget
                  </Link>
                </div>
              </div>

              <div className={support.macStage} aria-label="Chatr macOS app notification preview">
                <div className={support.macWindow}>
                  <div className={support.macTitleBar}>
                    <span className={support.windowDots} aria-hidden="true">
                      <i /><i /><i />
                    </span>
                    <span>Chatr</span>
                    <span className={support.macBadge}>3</span>
                  </div>
                  <div className={support.macBody}>
                    <div className={support.macSidebar}>
                      <div className={support.macSideTitle}>Live Visitors</div>
                      <div className={`${support.macVisitor} ${support.macVisitorActive}`}>
                        <strong>Sarah</strong>
                        <span>2 unread</span>
                      </div>
                      <div className={support.macVisitor}>
                        <strong>Anonymous visitor</strong>
                        <span>Online</span>
                      </div>
                      <div className={support.macVisitor}>
                        <strong>Returning visitor</strong>
                        <span>Away</span>
                      </div>
                    </div>
                    <div className={support.macMain}>
                      <div className={support.macMainLabel}>LIVE CHAT</div>
                      <div className={`${support.chatBubble} ${support.chatGuest}`}>
                        <span>Sarah</span>
                        Can we get notified when a new visitor arrives?
                      </div>
                      <div className={`${support.chatBubble} ${support.chatAgent}`}>
                        <span>Support</span>
                        Yes — the macOS app alerts you instantly.
                      </div>
                      <div className={support.macReply}>Reply from the app…</div>
                    </div>
                  </div>
                </div>

                <div className={support.notificationStack}>
                  <div className={support.macNotification}>
                    <div className={support.macIcon}><i className="fas fa-comment-dots" /></div>
                    <div>
                      <div className={support.macNotificationTitle}>Chatr <span>now</span></div>
                      <strong>New visitor message</strong>
                      <p>Sarah: Can you tell me more about your plans?</p>
                    </div>
                  </div>
                  <div className={support.macNotification}>
                    <div className={`${support.macIcon} ${support.macIconGreen}`}><i className="fas fa-user-plus" /></div>
                    <div>
                      <div className={support.macNotificationTitle}>Chatr <span>now</span></div>
                      <strong>New live visitor</strong>
                      <p>A visitor is viewing /pricing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.section}>
          <div className={s.sectionCenter}>
            <p className={s.sectionTag}>Own your support channel</p>
            <h2 className={s.sectionH2}>Your visitors. Your data. Your software.</h2>
            <p className={`${s.sectionP} ${s.sectionPCenter}`}>
              Chatr runs on your own VPS with PostgreSQL, Redis, and a single embeddable script.
              There are no per-seat fees, no vendor lock-in, and the widget is fully white-label.
            </p>
          </div>

          <ul className={`${s.featureCheckGrid} ${support.capabilityList}`}>
            <li><i className="fas fa-check" aria-hidden="true" /> Live visitor presence and page journey</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Visitor draft bubbles before send</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Unread conversation highlighting</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Real-time chat with typing indicators</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Images, video, voice notes, and files</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Canned replies and details requests</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Offline auto-reply when no one is online</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Mobile-compatible support workspace</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Installable PWA with visitor push notifications</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Browser push and macOS notifications</li>
            <li><i className="fas fa-check" aria-hidden="true" /> White-label widget palette</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Persistent 24-hour visitor sessions</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Returning visitor grouping</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Full message history and site timeline</li>
            <li><i className="fas fa-check" aria-hidden="true" /> Self-hosted data on your own server</li>
          </ul>

          <div className={s.highlight}>
            <p>
              <strong>Support drafts stay private.</strong> Visitor draft text travels only from
              the widget to the support workspace. Support typing events never send draft text to
              the visitor.
            </p>
          </div>
        </div>

        <div className={s.sectionAlt}>
          <div className={s.section}>
            <div className={s.sectionCenter}>
              <p className={s.sectionTag}>Ready when you are</p>
              <h2 className={s.sectionH2}>Turn visitors into conversations.</h2>
              <p className={`${s.sectionP} ${s.sectionPCenter}`}>
                Add the support widget to your site, see what it can do, or talk to us about a
                branded macOS app for your team.
              </p>
              <div className={s.heroCtas}>
                <Link href="/widget" className={s.btnPrimary}>
                  <i className="fas fa-comment-dots" aria-hidden="true" /> See the Support Widget
                </Link>
                <Link href="/contact" className={s.btnSecondary}>
                  <i className="fab fa-apple" aria-hidden="true" /> Build a macOS App
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
