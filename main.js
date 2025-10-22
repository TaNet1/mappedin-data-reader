import { getMapData } from '@mappedin/mappedin-js';

let mapData = null;

// 加载地图数据
async function loadMapData() {
    const loadBtn = document.getElementById('loadMapBtn');
    const status = document.getElementById('status');
    
    loadBtn.disabled = true;
    status.className = 'status loading';
    status.innerHTML = '<span class="loading-spinner"></span>正在加载地图数据...';

    try {
        mapData = await getMapData({
            key: 'mik_TmcJmohpc5cUYABxy587107e0',
            secret: 'mis_5uGBsPb2SlhnTwrBn1ZPiOayKV0iiBYKkvIsNi2QFtq932a10ad',
            mapId: '68b8079e1fd31f000b00f6b1',
        });

        status.className = 'status success';
        status.innerHTML = '✓ 地图数据加载成功！';

        displayJson();

        document.getElementById('downloadBtn').disabled = false;
        document.getElementById('copyBtn').disabled = false;
        document.getElementById('dataSection').style.display = 'block';

        console.log('地图数据:', mapData);

    } catch (error) {
        status.className = 'status error';
        status.innerHTML = `✗ 加载失败: ${error.message}`;
        console.error('Error loading map data:', error);
    } finally {
        loadBtn.disabled = false;
    }
}

// 显示JSON数据
function displayJson() {
    const jsonStr = JSON.stringify(mapData, null, 2);
    document.getElementById('jsonContainer').innerHTML = `<pre>${escapeHtml(jsonStr)}</pre>`;
}

// 下载JSON文件
function downloadData() {
    if (!mapData) return;

    const dataStr = JSON.stringify(mapData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mappedin-data-${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// 复制到剪贴板
function copyToClipboard() {
    if (!mapData) return;

    const dataStr = JSON.stringify(mapData, null, 2);
    navigator.clipboard.writeText(dataStr).then(() => {
        const btn = document.getElementById('copyBtn');
        const originalText = btn.textContent;
        btn.textContent = '✓ 已复制！';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        alert('复制失败: ' + err);
    });
}

// HTML转义
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// 添加事件监听器
document.getElementById('loadMapBtn').addEventListener('click', loadMapData);
document.getElementById('downloadBtn').addEventListener('click', downloadData);
document.getElementById('copyBtn').addEventListener('click', copyToClipboard);

console.log('Mappedin 数据读取器已准备就绪');

