import { HashRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { DefaultLayout } from '../layouts/DefaultLayout';
import { OnlyPageLayout } from '../layouts/OnlyPageLayout';
import { guideRoutes } from './guideRoutes';

// 라우팅 로직을 별도 컴포넌트로 분리하여 App.jsx를 깔끔하게 유지합니다.
export const AppRouter = () => {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={(
            <DefaultLayout wrapperClassName="page-main">
              <HomePage />
            </DefaultLayout>
          )}
        />
        <Route
          path="/about"
          element={(
            <DefaultLayout wrapperClassName="page-about" showFooter={false}>
              <AboutPage />
            </DefaultLayout>
          )}
        />
        <Route
          path="/contact"
          element={(
            <OnlyPageLayout>
              <ContactPage />
            </OnlyPageLayout>
          )}
        />
        {guideRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={(
              <OnlyPageLayout wrapperClassName={route.wrapperClassName}>
                {route.element}
              </OnlyPageLayout>
            )}
          />
        ))}
      </Routes>
    </HashRouter>
  );
};
