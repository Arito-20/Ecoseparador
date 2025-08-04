from flask import Flask, render_template, request, redirect, url_for
import os
import numpy as np
import sys
from threading import Timer
import webbrowser

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array, load_img

# Para rutas compatibles con PyInstaller
def resource_path(relative_path):
    """ Devuelve la ruta absoluta para PyInstaller o ejecución normal """
    if getattr(sys, 'frozen', False):
        return os.path.join(sys._MEIPASS, relative_path)
    return os.path.join(os.path.abspath("."), relative_path)

# Crear la app Flask con rutas dinámicas
app = Flask(__name__, template_folder=resource_path("templates"), static_folder=resource_path("static"))
app.config['UPLOAD_FOLDER'] = resource_path('static/uploads')

# Crear carpeta de subidas si no existe
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Cargar modelo entrenado
model = load_model(resource_path("mobilenet_model.h5"))

# Clases
class_names = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash']

# Métricas por clase
class_metrics = {
    'cardboard': {'accuracy': 0.91, 'precision': 0.91, 'recall': 0.91, 'f1_score': 0.91},
    'glass':     {'accuracy': 0.82, 'precision': 0.83, 'recall': 0.82, 'f1_score': 0.82},
    'metal':     {'accuracy': 0.84, 'precision': 0.80, 'recall': 0.88, 'f1_score': 0.84},
    'paper':     {'accuracy': 0.89, 'precision': 0.90, 'recall': 0.89, 'f1_score': 0.89},
    'plastic':   {'accuracy': 0.84, 'precision': 0.85, 'recall': 0.82, 'f1_score': 0.84},
    'trash':     {'accuracy': 0.67, 'precision': 0.71, 'recall': 0.63, 'f1_score': 0.67}
}

def prepare_image(image_path):
    img = load_img(image_path, target_size=(224, 224))
    img = img_to_array(img)
    img = np.expand_dims(img, axis=0)
    img = img / 127.5 - 1.0  # Preprocesamiento MobileNetV2
    return img

@app.route('/', methods=['GET', 'POST'])
def index():
    prediction = None
    img_path = None
    metrics = None

    if request.method == 'POST':
        if 'image' not in request.files:
            return redirect(request.url)
        file = request.files['image']
        if file.filename == '':
            return redirect(request.url)
        if file:
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
            file.save(filepath)

            img = prepare_image(filepath)
            preds = model.predict(img)
            class_idx = np.argmax(preds, axis=1)[0]
            prediction = class_names[class_idx]

            # Corregir ruta visible en navegador
            img_path = url_for('static', filename=f'uploads/{file.filename}')
            metrics = class_metrics.get(prediction)

    return render_template('index.html', prediction=prediction, img_path=img_path, metrics=metrics)

# Abrir navegador automáticamente
def open_browser():
    webbrowser.open("http://127.0.0.1:5000/")

if __name__ == '__main__':
    Timer(1, open_browser).start()
    app.run()
