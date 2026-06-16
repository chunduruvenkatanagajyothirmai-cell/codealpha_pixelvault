from pathlib import Path
import re
from collections import Counter
text = Path('script.js').read_text(encoding='utf-8')
entries = re.findall(r"\{\s*category: '([^']+)',", text)
print('total', len(entries))
print(Counter(entries))
