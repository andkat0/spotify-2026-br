import csv
import json

file_path = '/Users/andrekatayama/Documents/AI_Overall_Strategy/Interesse_InsightsFinder/Spotify_Insights_Finder_Insights_sobre_público-alvo.csv'
json_path = 'src/data/chartData.json'

data_points = []
try:
    with open(file_path, 'r', encoding='utf-8') as f:
        for _ in range(12):
            next(f)
        reader = csv.reader(f)
        header = next(reader)
        for row in reader:
            if len(row) < 7: continue
            try:
                indice = float(row[5].replace(',', '.'))
                relevancia = float(row[6].replace(',', '.'))
                if indice > 1.2 or relevancia > 0.4:
                    item_name = row[2].replace("'", "").replace('"', '')
                    data_points.append({
                        "x": relevancia,
                        "y": indice,
                        "label": f"{row[0].split(' - ')[-1]} - {item_name}",
                        "category": row[0]
                    })
            except ValueError:
                pass
except Exception as e:
    print(e)
    
with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(data_points, f)
