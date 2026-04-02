import pandas as pd

def predict_next_7_days(model, features, last_data):
    df = last_data.copy()
    predictions = []

    for i in range(7):
        X = df[features].iloc[-1:].copy()

        pred = model.predict(X)[0]
        predictions.append(float(pred))

        new_row = df.iloc[-1].copy()
        new_row['India'] = pred

        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)

    return predictions