import { ElementAPI } from "@avaya/infinity-elements-api";
import React, { useEffect, useState } from "react";
import styles from "./Element.module.css";

interface ElementProps {
  theme?: string;
}

const api = new ElementAPI({
  elementId: "simple-crm",
  debug: true,
});

const Element: React.FC<ElementProps> = ({ theme }) => {
  const [activeInteraction, setActiveInteraction] = useState<string | null>(null);
  const [interactionData, setInteractionData] = useState<any>(null);
  const [agentInfo, setAgentInfo] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState("");
  const [chatInteractionId, setChatInteractionId] = useState<string | null>(null);

  useEffect(() => {
    // 取得當前登入的客服人員資訊
    api.getUserInfo().then((info) => {
      setAgentInfo(info);
    }).catch(console.error);

    // 監聽 Sidebar 的 Interaction Accepted 事件
    const unsubscribeAccepted = api.onInteractionAccepted((interactionId) => {
      console.log("CRM 收到通話接聽事件:", interactionId);
      setActiveInteraction(interactionId as string);
      
      // 動態抓取這通電話的詳細資料 (包含客戶姓名與電話)
      api.getInteraction({ interactionId: interactionId as string })
        .then((data) => {
          setInteractionData(data);
        })
        .catch(console.error);
    });

    // 監聽 Sidebar 的 Interaction Ended 事件
    const unsubscribeEnded = api.onInteractionEnded((interactionId) => {
      console.log("CRM 收到通話結束事件:", interactionId);
      setActiveInteraction(null);
      setInteractionData(null); // 通話結束，清空客戶資料
    });

    // 監聽 Sidebar 的 Feed Message (客戶傳送文字訊息) 事件
    const unsubscribeMessage = api.onReceivedFeedMessage((message, intId) => {
      console.log("CRM 收到文字訊息:", message, intId);
      if (intId) setChatInteractionId(intId);
      setMessages((prev) => [...prev, message]);
    });

    // 告訴 MockHost 準備好了
    const readyChannel = new BroadcastChannel("element-ready");
    readyChannel.postMessage({ ready: true });

    return () => {
      api.destroy();
    };
  }, []);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const targetId = chatInteractionId || activeInteraction;
    if (!targetId) {
      alert("目前沒有對應的 Interaction ID，無法回覆。");
      return;
    }
    
    api.sendChatMessage({
      interactionId: targetId,
      text: inputText
    }).then(() => {
      // 本地預覽自己送出的訊息
      setMessages((prev) => [...prev, {
        id: Date.now().toString(),
        direction: 'out',
        message: inputText,
        createdAt: new Date().toISOString()
      }]);
      setInputText("");
    }).catch((err: any) => {
      console.error("發送訊息失敗:", err);
      alert("發送訊息失敗");
    });
  };

  const knowledgeBaseItems = [
    { id: 'kb1', title: 'iPhone 15 Pro Max 產品說明', content: '您好，這是 iPhone 15 Pro Max 的產品規格與使用說明書下載連結：https://example.com/iphone-15-manual' },
    { id: 'kb2', title: 'AirPods Pro 2 操作指南', content: '您好，AirPods Pro 2 的藍牙配對方式與降噪操作指南，請參考此網頁：https://example.com/airpods-guide' },
    { id: 'kb3', title: '退換貨政策', content: '您好，我們的退換貨政策為：商品到貨後 7 天內，保持包裝完整無損即可無條件退換。請問需要幫您辦理嗎？' }
  ];

  const handleSendKnowledge = (content: string) => {
    const targetId = chatInteractionId || activeInteraction;
    if (!targetId) {
      alert("目前沒有對應的 Interaction ID，無法發送知識庫內容。");
      return;
    }

    api.sendChatMessage({
      interactionId: targetId,
      text: content
    }).then(() => {
      setMessages((prev) => [...prev, {
        id: Date.now().toString(),
        direction: 'out',
        message: content,
        createdAt: new Date().toISOString()
      }]);
    }).catch((err: any) => {
      console.error("發送知識庫內容失敗:", err);
      alert("發送失敗");
    });
  };

  return (
    <div className={`${styles.container} ${activeInteraction ? styles.activeCall : ""}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          簡易 CRM 系統
        </h2>
        <div className={`${styles.statusBadge} ${activeInteraction ? styles.active : ""}`}>
          <div className={styles.statusDot}></div>
          {activeInteraction ? "通話中" : "待命區"}
        </div>
      </div>

      {activeInteraction ? (
        <div className={styles.customerProfile}>
          <div className={styles.customerCard}>
            <div className={styles.customerHeader}>
              <div className={styles.avatar}>
                {interactionData?.customer?.name ? interactionData.customer.name.substring(0, 2).toUpperCase() : "客戶"}
              </div>
              <div className={styles.customerInfo}>
                <h3>{interactionData?.customer?.name || "未知客戶"}</h3>
                <p>{interactionData?.customer?.number || "無電話號碼"}</p>
              </div>
            </div>
            <div className={styles.tagList}>
              <span className={`${styles.tag} ${styles.vip}`}>VIP 客戶</span>
              <span className={styles.tag}>常客</span>
              <span className={styles.tag}>線上購物</span>
            </div>
          </div>

          <div className={styles.orderHistory}>
            <div className={styles.sectionTitle}>最近訂單紀錄</div>
            <div className={styles.orderItem}>
              <div>
                <div className={styles.orderProduct}>iPhone 15 Pro Max</div>
                <div className={styles.orderDate}>2023-10-15</div>
              </div>
              <div className={styles.orderPrice}>$44,900</div>
            </div>
            <div className={styles.orderItem}>
              <div>
                <div className={styles.orderProduct}>AirPods Pro 2</div>
                <div className={styles.orderDate}>2023-09-02</div>
              </div>
              <div className={styles.orderPrice}>$7,490</div>
            </div>
          </div>

        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>☎️</div>
          <h3>等待來電中...</h3>
          {agentInfo ? (
            <div style={{ marginTop: '16px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <div style={{ fontSize: '13px', color: '#64748b' }}>目前值班客服</div>
                <button 
                  onClick={() => api.getUserInfo().then(setAgentInfo)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', color: '#3b82f6', padding: 0 }}
                  title="重新抓取客服資料"
                >
                  🔄 刷新
                </button>
              </div>
              <div style={{ fontWeight: '600', color: '#0f172a' }}>{agentInfo.firstName} {agentInfo.lastName}</div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>{agentInfo.email}</div>
            </div>
          ) : (
            <p>當你在側邊欄點擊 "Trigger Interaction Accepted" 時，這裡會自動帶出客戶資料！</p>
          )}
        </div>
      )}

      {messages.length > 0 && (
        <div className={styles.messagingSection}>
          <div className={styles.kbBox}>
            <div className={styles.sectionTitle}>📚 知識庫快捷回覆</div>
            <div className={styles.kbList}>
              {knowledgeBaseItems.map(item => (
                <div key={item.id} className={styles.kbItem}>
                  <span className={styles.kbTitle}>{item.title}</span>
                  <button 
                    className={styles.kbSendButton} 
                    onClick={() => handleSendKnowledge(item.content)}
                  >
                    一鍵發送
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.chatBox}>
            <div className={styles.sectionTitle}>💬 即時對話紀錄</div>
          <div className={styles.chatMessagesList}>
            {messages.map((msg) => (
              <div key={msg.id} className={styles.chatMessage}>
                <div className={styles.chatSender}>
                  {msg.direction === 'in' ? '客戶' : '系統'} ({new Date(msg.createdAt).toLocaleTimeString()})
                </div>
                <p className={styles.chatText}>{typeof msg.message === 'string' ? msg.message : '[多媒體訊息]'}</p>
              </div>
            ))}
          </div>
          <div className={styles.chatInputContainer}>
            <input 
              type="text" 
              className={styles.chatInput}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="輸入訊息回覆..."
            />
            <button className={styles.sendButton} onClick={handleSendMessage}>送出</button>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};

export default Element;
