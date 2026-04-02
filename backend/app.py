from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from model_loader import load_model
from utils import predict_next_7_days

import pandas as pd

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
model, features, last_data = load_model()


# -------------------------
# ROOT
# -------------------------
@app.get("/")
def home():
    return {"message": "COVID Prediction API Running"}


# -------------------------
# PREDICT
# -------------------------
@app.get("/predict")
def predict():
    predictions = predict_next_7_days(model, features, last_data)
    return {"predictions": predictions}


# -------------------------
# 🔥 INDIA YEARLY TRENDS
# -------------------------
@app.get("/india_trends")
def india_trends():
    try:
        # Johns Hopkins dataset (LIVE)
        url = "https://raw.githubusercontent.com/CSSEGISandData/COVID-19/master/csse_covid_19_data/csse_covid_19_time_series/time_series_covid19_confirmed_global.csv"

        df = pd.read_csv(url)

        # Filter India
        india = df[df["Country/Region"] == "India"]

        # Drop lat/long + province
        india = india.drop(columns=["Province/State", "Country/Region", "Lat", "Long"])

        # Convert wide → long
        india = india.melt(var_name="date", value_name="cases")

        # Convert date
        india["date"] = pd.to_datetime(india["date"])

        # Create year column
        india["year"] = india["date"].dt.year

        result = {}

        for year in [2020, 2021, 2022]:
            yearly = india[india["year"] == year]

            result[str(year)] = yearly.to_dict(orient="records")

        return result

    except Exception as e:
        return {"error": str(e)}
