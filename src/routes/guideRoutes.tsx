import type { ReactNode } from 'react';
import { PubGuidePage } from '../pages/guide/PubGuidePage';
import { InputFormPage } from '../pages/guide/InputFormPage';
import { PopupPage } from '../pages/guide/PopupPage';
import { SpinnerPage } from '../pages/guide/SpinnerPage';
import { TabPage } from '../pages/guide/TabPage';
import { AccordionPage } from '../pages/guide/AccordionPage';
import { PullToRefreshPage } from '../pages/guide/PullToRefreshPage';
import { InfiniteScrollPage } from '../pages/guide/InfiniteScrollPage';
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
    path: '/pub-guide/spinner',
    element: <SpinnerPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/tab',
    element: <TabPage />,
    wrapperClassName: 'page-pub-sample',
  },
  {
    path: '/pub-guide/accordion',
    element: <AccordionPage />,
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
    path: '/pub-guide/a-z-navigation',
    element: <AZNavigationPage />,
    wrapperClassName: 'page-pub-sample',
  },
];
