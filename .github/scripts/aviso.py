import json, os, sys
from pywebpush import webpush, WebPushException

clave, sub = os.environ.get('VAPID_PRIVATE_KEY', '').strip(), os.environ.get('PUSH_SUB', '').strip()
aviso = json.load(open('data/avisos.json', encoding='utf-8'))
if not aviso.get('titulo'):
    sys.exit(print('Sin aviso que enviar.'))
if not clave or not sub:
    sys.exit(print('Faltan los secretos VAPID_PRIVATE_KEY o PUSH_SUB; no se envía.'))
try:
    webpush(json.loads(sub), json.dumps(aviso, ensure_ascii=False), vapid_private_key=clave,
            vapid_claims={'sub': 'https://eddy970728.github.io/PandarIA-News/'}, ttl=43200)
    print('Aviso enviado.')
except WebPushException as e:
    # Sin imprimir la suscripción: los registros de un repo público son visibles.
    sys.exit(f'No se pudo enviar (código {getattr(e.response, "status_code", "?")}). Vuelve a activar los avisos.')
except ValueError:
    sys.exit('Algún secreto está mal copiado.')
