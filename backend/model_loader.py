import joblib
import pandas as pd

import joblib

def load_model():
    try:
        model = joblib.load("model/covid_model.pkl")
        features = []
        last_data = None
        return model, features, last_data
    except Exception as e:
        print("MODEL LOAD ERROR:", e)
        return None, None, None