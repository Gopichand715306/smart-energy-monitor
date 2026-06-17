// Native Fetch Request Management Architecture utilizing Abort Signals
export async function getEnergyData(signal) {
  const response = await fetch('/mockData.json', { signal });
  if (!response.ok) {
    throw new Error('An error occurred querying energy database logs.');
  }
  return response.json();
}

export async function getApplianceData(id, signal) {
  const response = await fetch('/mockData.json', { signal });
  if (!response.ok) {
    throw new Error('Could not read appliance telemetry array specifications.');
  }
  const data = await response.json();
  return data.find(item => item.id === id);
}