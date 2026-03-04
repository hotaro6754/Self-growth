/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PGOSProvider } from './context/PGOSContext';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <PGOSProvider>
      <Dashboard />
    </PGOSProvider>
  );
}
