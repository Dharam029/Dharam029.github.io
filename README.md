# Asia Trade Intelligence

**Created by [Dharam Dev Basumatary](https://github.com/Dharam029)** · India, China and ASEAN

[Launch the complete app](https://asia-trade-intelligence.streamlit.app/) · [Portfolio](https://dharam029.github.io/Trade-Intelligence/) · [中文演示](https://dharam029.github.io/Trade-Intelligence/?lang=zh) · [Project brief](Trade-Intelligence/Project-evidence.pdf)

I built a multilingual analytics dashboard using Python, pandas, Streamlit and Apache ECharts. It compares merchandise trade, examines supplier concentration, models disruption and estimates landed costs. The full application runs on Streamlit. This public repository contains the portfolio and reviewer materials. The Python implementation, test suite and source history are private.

## Verify the project

1. Enter the dashboard and check the creator credit. Open **Market Opportunity Finder** and choose **Saved tea**. The saved case works without entering API credentials.
2. Select 2025 and HS 090230. India supplied 0.75% of China's import value and 9.22% of Singapore's in this category.
3. Change only the product to HS 090240. The shares change to 33.22% and 9.82%. Compare the result with the [browser example](https://dharam029.github.io/Trade-Intelligence/#market).
4. Try the [cost calculator](https://dharam029.github.io/Trade-Intelligence/#cost). At the example settings, the shipment costs $5,226. Increase freight by $100. An 8% duty on that extra freight raises the total by $108 to $5,334.

## Methodology

The example uses annual imports of black and partly fermented tea from [UN Comtrade](https://comtrade.un.org/), saved 23 December 2026. The two codes distinguish immediate packs of up to 3 kg and over 3 kg. Divide each market’s imports from India by its imports from the world for the same period and product. Missing observations are distinct from zero. National figures cannot establish Assam origin or profitability. Costs are hypothetical.

## Development record

| Date | Work | Private commit reference |
|---|---|---|
| 23 December 2026 | Initial application, documentation and tests | `a783dab2cd09` |
| 23 December 2026 | Supply chain scenarios, landed costs and tea analysis | `0084029b63b9` |
| 28 December 2026 | v1.0.0 attribution and application tests | `37405c97f226` |

The v1.0.0 local Python test run passed 103 tests. These are creator-provided records. A reviewer can reproduce the case and ask for a live technical walkthrough to assess individual contributions. The commit references can be matched during that walkthrough.

© 2026 Dharam Dev Basumatary. All rights reserved in original contributions. Third-party rights and data terms remain with their respective owners.
