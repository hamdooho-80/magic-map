# AI 목소리 만들기

앱에서 나오는 영어 문장을 AI 목소리 녹음 파일(`voice/*.mp3`)로 만드는 도구예요.
단어나 대사를 추가한 뒤에 다시 실행하면 새 문장까지 녹음돼요.

- 목소리: 단어·문제는 **하트**(af_heart), 칭찬은 **벨라**(af_bella)
- 속도: 깨끗한 속도(0.92)로 만든 뒤 음높이를 유지한 채 느리게(0.69) 늘려요
- 모델: 오픈소스 [Kokoro](https://github.com/thewh1teagle/kokoro-onnx). 계정·API 키·비용이 없어요

## 준비

- Python 3.10 이상, Node.js, ffmpeg
- `pip install -r tools/voice/requirements.txt`

## 실행

저장소 맨 위 폴더에서:

```
python tools/voice/build.py
```

- 처음 실행할 때 모델 파일(약 350MB)을 `tools/voice/models/`에 받아요. 이 폴더는 git에 올라가지 않아요.
- `voice/`의 mp3와 `voice/ai.js`의 문장 목록, `sw.js`의 오프라인 파일 목록이 새로 만들어져요.
- 올리기 전에 `sw.js`의 `CACHE` 이름 숫자를 하나 올려 주세요(예: `magic-map-v6` → `magic-map-v7`). 그래야 태블릿이 새 파일을 받아요.

## 파일

- `collect.js`: 앱 파일에서 말하는 문장을 모아요
- `build.py`: 녹음 파일을 만들어요
