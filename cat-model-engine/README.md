# Catastrophe Risk Model Engine

## Overview
This directory contains a production-grade, stochastic **Hurricane Catastrophe Loss Simulation Engine**. Built entirely in Python, it mirrors the quantitative hazard and exposure modeling principles utilized by core industry actuarial firms (such as Verisk/AIR or Moody's RMS).

This engine runs a **100,000-year Monte Carlo simulation** of synthetic hurricane landfalls across a geospatial grid of properties in South Florida (Miami-Dade), evaluating extreme risk down to the 1,000-year return period.

## Mathematical Architecture

The simulation is broken down into four core vector-optimized modules:

### 1. Exposure Module (`exposure.py`)
Generates a highly-resolved synthetic property portfolio constrained to the Miami-Dade bounding box (Lat $25.0^\circ\text{N}$ to $27.0^\circ\text{N}$, Lon $-81.0^\circ\text{W}$ to $-80.0^\circ\text{W}$).
- Properties are differentiated by construction type (**Wood Frame** vs. **Reinforced Concrete**).
- Total Insured Value (TIV) is modeled using a lognormal distribution.

### 2. Hazard Module (`hazard.py`)
Generates the Stochastic Event Set using Poisson and Weibull distributions.
- Calculates local wind speed at every property coordinate using a parameterized **Holland Wind Profile**.
- Wind decay is explicitly calculated utilizing vectorized Haversine geospatial distancing algorithms.

### 3. Vulnerability Module (`vulnerability.py`)
Applies distinct, parameterized engineering damage functions mapping local wind speed to a Mean Damage Ratio (MDR).
- **Wood Frame:** Modeled as fragile; hits 50% destruction (MDR 0.5) at $\approx 90\text{ knots}$.
- **Reinforced Concrete:** Modeled as highly resilient; maintains structural integrity (MDR $< 0.1$) until breached by intense winds ($\approx 120\text{ knots}$).

### 4. Financial Engine Module (`engine.py`)
Computes the Gross Ground Up Loss ($\text{TIV} \times \text{MDR}$). Extrapolates standard actuarial metrics:
- **Average Annual Loss (AAL)**
- **Occurrence Exceedance Probability (OEP)**
- **Aggregate Exceedance Probability (AEP)**
- **Probable Maximum Loss (PML)** (e.g., 100-Year and 250-Year thresholds).

## Setup & Execution

**Prerequisites:**
- Python 3.9+
- A standard headless or Linux environment

```bash
# 1. Navigate to the engine directory
cd cat-model-engine/

# 2. Setup the virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install strictly required data-science dependencies
pip install -r requirements.txt

# 4. Execute the fully vectorized 100,000-year pipeline
python pipeline.py --years 100000 --locations 10000
```

## Analytics Outputs
All outputs are generated utilizing a customized executive dark-mode aesthetic. Visual assets are saved directly to `outputs/` without blocking the standard output (ideal for CI/CD or Cloud Server environments):

- `vulnerability_curves.png`: Engineering curves for construction types.
- `ep_curves.png`: Actuarial Exceedance Probability Log-curves.
- `exposure_heatmap.png`: High-density spatial mapping of extreme wind landfalls against property density.
