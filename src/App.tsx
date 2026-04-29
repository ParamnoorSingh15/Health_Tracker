/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HealthProvider } from './context/HealthContext';
import { Home } from './pages/Home';

export default function App() {
  return (
    <HealthProvider>
      <Home />
    </HealthProvider>
  );
}
