import Link from "next/link";

import { TRUST_LINK_CLASS } from "../../pages/trust-page";
import type { TrustDict } from "../en/trust";

export const ruTrust: TrustDict = {
  meta: {
    title: "Доверие и безопасность | Loyal",
    description:
      "Архитектура Loyal некастодиальна. Ваш аккаунт является смарт-аккаунтом Squads, доход поступает из Kamino, а средства работают независимо от Loyal.",
    ogImageAlt: "Доверие и безопасность Loyal",
  },
  breadcrumb: { home: "Главная", page: "Доверие" },
  hero: {
    title: "Ваши средства доступны и без Loyal",
    body: "Ваши ключи остаются у вас. Ваш аккаунт является смарт-аккаунтом Squads, а доход поступает из Kamino, то есть из той же инфраструктуры, которая защищает миллиарды долларов в Solana. Всё продолжит работать независимо от того, работаем ли мы.",
    cta: "Открыть кошелёк",
    imageAlt: "Кошелёк в браузерном расширении Loyal с балансом аккаунта",
  },
  secures: {
    title: "Что защищает ваши средства",
    description: (
      <>
        Большую часть защиты ваших денег обеспечивает инфраструктура, которая
        уже защищает миллиарды в Solana. О том, что всё же может пойти не так,
        читайте в разделе{" "}
        <Link className={TRUST_LINK_CLASS} href="/ru/risks">
          Риски Earn
        </Link>
        .
      </>
    ),
    cards: {
      squads: {
        title: "Squads",
        body: "Ваш аккаунт работает на программе смарт-аккаунтов Squads. Её исходный код открыт, она прошла аудит OtterSec, одной из ведущих компаний по безопасности в Solana, и является самым распространённым стандартом смарт-аккаунтов в Solana.",
      },
      kamino: {
        title: "Kamino",
        body: "Доход поступает из лендинговых хранилищ Kamino, крупнейшего протокола кредитования в Solana. Это та же инфраструктуры, в которую направляют средства Phantom и Anchorage.",
      },
      nonCustodial: {
        title: "Некастодиальная модель",
        body: "Loyal никогда не хранит ваши приватные ключи и не имеет права подписи в вашем аккаунте.",
      },
      policy: {
        title: "Политика ончейн",
        body: "Соблюдение лимитов расходов, списков разрешённых токенов и одобренных программ обеспечивает программа Squads, а не наши серверы.",
      },
    },
  },
  noLockIn: {
    title: "Без привязки",
    body: (
      <>
        Ваш смарт-аккаунт работает на программе Squads. Он не зависит ни от
        нашего фронтенда, ни от нашего API, ни от нашего разрешения. Получить
        к нему доступ может любой клиент Solana, включая CLI на вашем
        собственном компьютере.
      </>
    ),
    cta: "Что будет, если Loyal закроется",
    ctaHref: "/ru/risks",
    imageAlt:
      "Быстрый старт с Loyal SDK: клиентские библиотеки, которые работают с ончейн-программами",
  },
  verify: {
    title: "Проверьте сами",
    description: (
      <>
        Весь код, который пишет Loyal, открыт под лицензией AGPL-3.0:
        кошелёк, расширение, SDK и алгоритм Earn. Читайте код, собирайте его
        сами или сделайте форк всего проекта. Состояние хранится ончейн,
        поэтому форк остаётся совместимым со всем остальным.
      </>
    ),
    cards: {
      accounts: {
        title: "Смарт-аккаунты",
        body: "Они работают в основной сети Solana на программе смарт-аккаунтов Squads, которая прошла аудит.",
      },
      clients: {
        title: "Клиенты с открытым кодом",
        body: "Кошелёк, расширение и SDK находятся в публичных репозиториях, и вы можете собрать и запустить их сами.",
      },
    },
    closing: (
      <>
        Читайте каждую строку на{" "}
        <Link className={TRUST_LINK_CLASS} href="https://github.com/loyal-labs">
          github.com/loyal-labs
        </Link>
        .
      </>
    ),
  },
  trackRecord: {
    title: "История работы",
    description:
      "Цифры, которые можно проверить, а не заявления, которые приходится принимать на веру.",
    cards: {
      incidents: {
        title: "Ноль инцидентов",
        body: "С запуска в октябре 2025 года потерь средств пользователей не было.",
      },
      aum: {
        title: "Активы под управлением в реальном времени",
        body: (
          <>
            Обновляются в реальном времени на{" "}
            <Link
              className={TRUST_LINK_CLASS}
              href="https://stats.askloyal.com"
            >
              stats.askloyal.com
            </Link>
            .
          </>
        ),
      },
      reports: {
        title: "Ежеквартальные отчёты о прозрачности",
        body: (
          <>
            Публикуются каждый квартал начиная с четвёртого квартала 2025
            года, с адресами и балансами казначейства.{" "}
            <Link
              className={TRUST_LINK_CLASS}
              href="https://docs.askloyal.com/transparency/q2-2026"
            >
              Читать последний отчёт
            </Link>
            .
          </>
        ),
      },
    },
  },
  onTheRecord: {
    title: "Публично и официально",
    description:
      "Loyal раскрывает больше, чем обязан, и делает это там, где раскрытие может проверить кто-то, кроме нас.",
    cards: {
      blockworks: {
        title: "Отчёт Blockworks B2",
        body: (
          <>
            Loyal входит в число 35 протоколов с полным раскрытием информации
            по стандарту прозрачности B2 наряду с Jupiter, dYdX и Morpho.
            Отчёт за первое полугодие 2026 года опубликован.{" "}
            <Link
              className={TRUST_LINK_CLASS}
              href="https://blockworks.com/token-transparency/filing/loyal/loyal-2026-h1-b2-v1.0"
            >
              Читать отчёт
            </Link>
            .
          </>
        ),
      },
      metadao: {
        title: "MetaDAO",
        body: (
          <>
            ICO в октябре 2025 года собрало заявки на $75,9 млн при цели
            $2,5 млн, то есть с переподпиской примерно в 30 раз. Казначейством
            управляет футархия, а не кошелёк основателя.{" "}
            <Link
              className={TRUST_LINK_CLASS}
              href="https://www.metadao.fi/projects/loyal/fundraise"
            >
              Посмотреть раунд
            </Link>
            .
          </>
        ),
      },
      solanaWallets: {
        title: "Каталог кошельков Solana",
        body: (
          <>
            Loyal входит в каталог кошельков на официальном сайте Solana
            вместе с Phantom, Solflare и Backpack. Посмотреть можно на{" "}
            <Link
              className={TRUST_LINK_CLASS}
              href="https://solana.com/wallets"
            >
              solana.com/wallets
            </Link>
            .
          </>
        ),
      },
    },
    closing: "Кроме того, Solana Mobile включила Loyal в подборку Seeker Summer, а Superteam его поддерживает.",
  },
};
