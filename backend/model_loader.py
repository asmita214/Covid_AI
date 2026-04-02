import joblib
import pandas as pd

def load_model():
    model = joblib.load("../model/covid_model.pkl")
    features = joblib.load("../model/features.pkl")
    last_data = pd.read_csv("../model/last_data.csv")

    return model, features, last_data