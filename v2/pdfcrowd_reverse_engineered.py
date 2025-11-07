#!/usr/bin/env python3
"""
PDFCrowd Reverse Engineered Scraper
Dựa trên phân tích JavaScript của PDFCrowd
"""

import requests
import json
import time
import random
import re
import base64
import os
from urllib.parse import urljoin
from typing import Dict, Any, Optional
import argparse


class PDFCrowdReverseEngineered:
    def __init__(self, proxy=None):
        self.session = requests.Session()
        self.proxy = proxy
        self.setup_session()
        self.fp_obj = None  # Fingerprint object
        self.ias_value = 0  # IAS value
        
        # Tạo folder output nếu chưa có
        if not os.path.exists('output'):
            os.makedirs('output')
        
    def setup_session(self):
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
            'Accept-Language': 'en-US,en;q=0.9,vi;q=0.8',
            'Accept-Encoding': 'gzip, deflate, br',
            'DNT': '1',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Sec-Fetch-User': '?1',
            'Cache-Control': 'max-age=0'
        })
        
        # Thiết lập proxy nếu có
        if self.proxy:
            self.session.proxies = {
                'http': self.proxy,
                'https': self.proxy
            }
            print(f"✅ Đã thiết lập proxy: {self.proxy}")
        else:
            print("✅ Đã thiết lập session với headers giống browser thật")
    
    
    def get_csrf_token(self) -> Optional[str]:
        """Lấy CSRF token từ trang chính"""
        print("🔄 Lấy CSRF token...")
        
        response = self.session.get('https://pdfcrowd.com/html-to-pdf/')
        response.raise_for_status()
        
        # Tìm CSRF token
        csrf_match = re.search(r'name="csrfmiddlewaretoken" value="([^"]+)"', response.text)
        if csrf_match:
            token = csrf_match.group(1)
            print(f"✅ Đã lấy CSRF token: {token[:20]}...")
            return token
        else:
            print("❌ Không tìm thấy CSRF token")
            return None
    
    def get_ias_token(self) -> int:
        """Lấy IAS token từ cookies (dựa trên JavaScript)"""
        # Lấy iastoken từ cookies
        iastoken = self.session.cookies.get('iastoken')
        if iastoken:
            # Parse theo format: "timestamp:hash:value"
            parts = iastoken.split(':')
            if len(parts) >= 1:
                timestamp = int(parts[0])
                print(f"✅ Đã lấy IAS token: {timestamp}")
                return timestamp
        
        # Tạo timestamp hiện tại nếu không có cookie
        import time
        current_timestamp = int(time.time())
        print(f"⚠️ Không có IAS token, sử dụng timestamp hiện tại: {current_timestamp}")
        return current_timestamp
    
    def calculate_ias_value(self, base_token: int) -> int:
        """
        Tính toán IAS value dựa trên JavaScript logic
        Dựa trên hàm setIAS() trong JavaScript
        """
        # fpIAS flags (từ JavaScript):
        # 1 = mouseenter event
        # 2 = screenX click
        # 4 = screenY click  
        # 8 = originalEvent
        # 16 = !navigator.webdriver
        # 32 = non-interactive
        
        # Giả lập các events như browser thật
        fp_ias = 0
        fp_ias |= 1   # mouseenter
        fp_ias |= 2   # screenX
        fp_ias |= 4   # screenY
        fp_ias |= 8   # originalEvent
        fp_ias |= 16  # !navigator.webdriver
        # Không set 32 (non-interactive) vì chúng ta đang tương tác
        
        # Tính toán theo logic JavaScript
        if base_token != "invalid":
            # Tạo Uint32Array như trong JS
            e = 15 & base_token  # base & 15
            o = base_token & ~(63 << e)  # base & ~(63 << e)
            o = o | (fp_ias << e)  # o | (fpIAS << e)
            o = 4294967295 ^ o  # 0xFFFFFFFF ^ o
            
            print(f"✅ Đã tính IAS value: {o} (base: {base_token}, fpIAS: {fp_ias})")
            return o
        else:
            # Fallback
            result = 2 ** 29
            print(f"⚠️ Sử dụng IAS fallback: {result}")
            return result
    
    def convert_url_to_pdf(self, url: str, output_file: str, **options) -> Dict[str, Any]:
        """
        Chuyển đổi URL thành PDF với logic reverse engineered
        """
        print(f"🚀 Bắt đầu chuyển đổi: {url}")
        
        # Lấy CSRF token
        csrf_token = self.get_csrf_token()
        if not csrf_token:
            return {'status': 'error', 'message': 'Không thể lấy CSRF token'}
        
        # Lấy và tính toán IAS
        base_token = self.get_ias_token()
        ias_value = self.calculate_ias_value(base_token)
        
        # Chuẩn bị form data theo đúng format từ JavaScript
        form_data = {
            'csrfmiddlewaretoken': csrf_token,
            'conversion_source': 'uri',
            'src': url,
            'output_format': 'pdf',
            'page_size': 'predefined',
            'page_format': 'a4',
            'page_orientation': 'portrait',
            'block_ads': 'on',
            'enable_remove_zindex': 'off',
            'main_content_only': 'off',
            'readability_enhancements': 'on',
            'viewport_width_mode': 'default',
            'api_version': '2.24.04',
            'hmargin': '0.2in',
            'vmargin': '0.2in',
            'margin_type': 'default',
            'page_layout': '',
            'initial_pdf_zoom_type': '',
            'lazy_loaded_resources': 'on',
            'html_zoom': '100',
            'scale_factor': '100',
            'pdf_scaling_factor': '133',
            'user_pwd': '',
            'owner_pwd': '',
            '_dontcare': '',
            'ias': str(ias_value),  # IAS value đã tính toán
            'fp': '-1'  # Fingerprint placeholder
        }
        
        # Cập nhật với options
        form_data.update(options)
        
        # Headers cho POST request
        headers = {
            'Referer': 'https://pdfcrowd.com/html-to-pdf/',
            'Origin': 'https://pdfcrowd.com',
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin'
        }
        
        
        print("📤 Gửi request chuyển đổi...")
        response = self.session.post(
            'https://pdfcrowd.com/form/json/convert/uri/v2/',
            data=form_data,
            headers=headers,
            timeout=60
        )
        
        print(f"📥 Response status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"📊 Response: {result}")
            
            if result.get('status') == 'ok':
                pdf_url = urljoin('https://pdfcrowd.com', result['uri'])
                print(f"✅ Chuyển đổi thành công!")
                print(f"📄 PDF URL: {pdf_url}")
                
                # Tải file PDF
                if self.download_pdf(pdf_url, output_file):
                    return {
                        'status': 'success',
                        'url': url,
                        'output_file': output_file,
                        'pdf_url': pdf_url,
                        'demo': result.get('demo', False),
                        'api_version': result.get('apiVersion', '')
                    }
                else:
                    return {'status': 'error', 'message': 'Không thể tải file PDF'}
            else:
                return {'status': 'error', 'message': f"API error: {result.get('error', 'Unknown error')}"}
        else:
            print(f"❌ HTTP Error: {response.status_code}")
            print(f"Response: {response.text[:200]}...")
            return {'status': 'error', 'message': f'HTTP {response.status_code}'}
    
    def download_pdf(self, pdf_url: str, filename: str) -> bool:
        """Tải file PDF vào folder output"""
        print(f"📥 Tải PDF từ: {pdf_url}")
        
        response = self.session.get(pdf_url, timeout=30)
        response.raise_for_status()
        
        # Lưu vào folder output
        output_path = os.path.join('output', filename)
        with open(output_path, 'wb') as f:
            f.write(response.content)
        
        print(f"✅ Đã tải thành công: {output_path}")
        return True
    


def main():
    """Hàm main để chạy script"""
    # List URL cần chuyển đổi (chỉ 1 URL để tiết kiệm proxy)
    url_list = [
        "https://www.google.com"
    ]
    
    # List proxy để test (có thể thay đổi)
    proxy_list = [
        None,  # Không proxy
        "http://mobi8:Infi2132@api.yourproxy.click:5108",
        "http://mobi7:Infi2132@api.yourproxy.click:5107",
        "http://mobi6:Infi2132@api.yourproxy.click:5106",
        "http://mobi5:Infi2132@api.yourproxy.click:5105"
    ]
    
    # Sử dụng proxy thứ 1 (không proxy)
    current_proxy = proxy_list[2]
    
    scraper = PDFCrowdReverseEngineered(proxy=current_proxy)
    results = []
    
    print(f"🚀 Bắt đầu chuyển đổi {len(url_list)} URL...")
    
    for i, url in enumerate(url_list, 1):
        print(f"\n📄 [{i}/{len(url_list)}] Chuyển đổi: {url}")
        
        # Tạo tên file từ URL
        domain = url.replace("https://", "").replace("http://", "").replace("www.", "")
        output_filename = f"{domain.replace('/', '_').replace('.', '_')}.pdf"
        
        # Chuyển đổi URL thành PDF
        result = scraper.convert_url_to_pdf(url, output_filename)
        results.append(result)
        
        if result['status'] == 'success':
            print(f"✅ Thành công: {result['output_file']}")
        else:
            print(f"❌ Lỗi: {result['message']}")
    
    print(f"\n📊 Tổng kết:")
    print(f"✅ Thành công: {sum(1 for r in results if r['status'] == 'success')}")
    print(f"❌ Lỗi: {sum(1 for r in results if r['status'] == 'error')}")
    
    print(f"\n📋 Chi tiết kết quả:")
    for i, result in enumerate(results, 1):
        status_icon = "✅" if result['status'] == 'success' else "❌"
        print(f"{status_icon} [{i}] {result.get('url', 'N/A')} -> {result.get('output_file', 'N/A')}")


if __name__ == "__main__":
    main()