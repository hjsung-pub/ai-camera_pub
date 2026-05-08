import type { ReactNode } from 'react';
import { PubGuidePage } from '../pages/guide/PubGuidePage';
import { PullToRefreshPage } from '../pages/guide/PullToRefreshPage';
import { InfiniteScrollPage } from '../pages/guide/InfiniteScrollPage';
import { PopupPage } from '../pages/guide/PopupPage';
import { InputFormPage } from '../pages/guide/InputFormPage';
import { AccordionPage } from '../pages/guide/AccordionPage';
import { AZNavigationPage } from '../pages/guide/AZNavigationPage';

export type GuideRouteConfig = {
  path: string;
  element: ReactNode;
  wrapperClassName: string;
};

export const guideRoutes: GuideRouteConfig[] = [
  {
    path: 'pub-guide',
    element: <PubGuidePage />,
    wrapperClassName: 'page-pub-guide',
  },
  {
    path: '/pub-guide/input-form',
    element: <InputFormPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/custom-popup',
    element: <PopupPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/pull-to-refresh',
    element: <PullToRefreshPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/infinite-scroll',
    element: <InfiniteScrollPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/accordion',
    element: <AccordionPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/a-z-navigation',
    element: <AZNavigationPage />,
    wrapperClassName: 'page-pub-sample',
  },
];
