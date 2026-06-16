"use client";

import React, { useState } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Users, MessageSquare, Send, Heart, MessageCircle, Plus, Sparkles, UserPlus } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const SocialTab: React.FC = () => {
  const {
    profile,
    friends,
    messages,
    posts,
    activeChatFriendId,
    setActiveChatFriendId,
    sendChatMessage,
    sendFriendRequest,
    addPost,
    likePost,
    addCommentToPost
  } = useGameHub();

  const [chatText, setChatText] = useState("");
  const [postText, setPostText] = useState("");
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [friendNameInput, setFriendNameInput] = useState("");

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim() || !activeChatFriendId) return;
    playClick();
    sendChatMessage(activeChatFriendId, chatText.trim());
    setChatText("");
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    playClick();
    addPost(postText.trim());
    setPostText("");
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId] || "";
    if (!text.trim()) return;
    playClick();
    addCommentToPost(postId, text.trim());
    setCommentInputs(prev => ({ ...prev, [postId]: "" }));
  };

  const handleAddFriendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendNameInput.trim()) return;
    playClick();
    const success = sendFriendRequest(friendNameInput.trim());
    if (success) {
      alert(`Neural transmit sent to player '${friendNameInput.trim()}'. They will appear online shortly.`);
      setFriendNameInput("");
    } else {
      alert(`Transmit failed. Player '${friendNameInput.trim()}' is already in your synchronized list.`);
    }
  };

  const activeFriend = friends.find(f => f.id === activeChatFriendId);
  const activeChats = activeChatFriendId ? (messages[activeChatFriendId] || []) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-slate-800">
      
      {/* LEFT SIDEBAR: FRIENDS LIST */}
      <div className="space-y-6 lg:col-span-1">
        
        {/* ADD FRIEND WIDGET */}
        <div className="p-4 rounded-3xl clay-card border border-white/80 shadow-md">
          <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-3 flex items-center gap-1.5">
            <UserPlus className="w-4 h-4 text-cyan-600" /> Synapse Synchronizer
          </h3>
          <form onSubmit={handleAddFriendSubmit} className="flex gap-2 text-xs">
            <input
              type="text"
              required
              value={friendNameInput}
              onChange={(e) => setFriendNameInput(e.target.value)}
              placeholder="Username entry..."
              className="clay-input flex-1 font-semibold py-2"
              id="social-friend-name-input"
            />
            <button
              type="submit"
              className="px-3.5 clay-cyan text-cyan-955 border border-white/60 font-black rounded-xl shadow-sm transition-all uppercase"
              id="social-add-friend-btn"
            >
              TRANSMIT
            </button>
          </form>
        </div>

        {/* FRIENDS LIST BOX */}
        <div className="p-5 rounded-3xl clay-card border border-white/80 space-y-4 shadow-lg">
          <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-violet-500" /> DIRECT MESSAGES
          </h3>
          
          <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
            {friends.map((f) => (
              <div
                key={f.id}
                onClick={() => {
                  playClick();
                  setActiveChatFriendId(f.id);
                }}
                onMouseEnter={playTick}
                className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all duration-300 ${
                  activeChatFriendId === f.id
                    ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                    : "clay-card bg-white/40 border border-white/60 hover:bg-slate-100/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.avatar} alt={f.name} className="w-full h-full object-cover" />
                    </div>
                    {/* Status dot */}
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-white ${
                      f.status === "online" ? "bg-emerald-500" :
                      f.status === "in-game" ? "bg-cyan-500 animate-pulse" :
                      f.status === "away" ? "bg-yellow-500" : "bg-slate-400"
                    }`} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-850">
                      {f.name}
                    </h4>
                    <p className="text-[9px] text-slate-500 tracking-wide font-semibold mt-0.5">
                      {f.status === "in-game" ? `Playing ${f.currentActivity}` : f.status}
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 clay-purple border border-white/60 rounded text-[8px] font-black text-violet-950 uppercase tracking-wider shrink-0 shadow-sm">
                  {f.badge}
                </span>

              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MIDDLE/RIGHT VIEW SHELL: DIRECT CHAT OR POSTS FEED */}
      <div className="lg:col-span-2 space-y-6">
        
        {activeChatFriendId && activeFriend ? (
          
          /* ACTIVE DIRECT CHAT WINDOW */
          <div className="p-5 rounded-3xl clay-card border border-white/80 flex flex-col justify-between h-[510px] animate-fade-in shadow-lg">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden bg-slate-100 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={activeFriend.avatar} alt={activeFriend.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-850">
                    {activeFriend.name}
                  </h3>
                  <div className="text-[10px] text-cyan-650 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" /> Channel Link Secured
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setActiveChatFriendId(null)}
                className="px-3.5 py-1.5 clay-card border border-white/85 hover:bg-slate-50 text-slate-600 hover:text-slate-800 text-[10px] font-black tracking-widest rounded-xl uppercase transition-all shadow-sm"
                id="social-close-chat-btn"
              >
                CLOSE CHAT
              </button>
            </div>

            {/* Chats list */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1 text-xs font-semibold scrollbar-thin">
              {activeChats.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      m.sender === "user"
                        ? "clay-purple text-violet-955 rounded-tr-none border border-white/60 shadow-sm"
                        : "border border-slate-200/80 bg-slate-50 text-slate-700 rounded-tl-none shadow-inner"
                    }`}
                  >
                    <p className="leading-relaxed font-semibold">{m.text}</p>
                    <span className="text-[8px] text-slate-400 font-bold block mt-1 text-right">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Dock */}
            <form onSubmit={handleSendChat} className="flex gap-2 pt-4 border-t border-slate-200">
              <input
                type="text"
                value={chatText}
                onChange={(e) => setChatText(e.target.value)}
                placeholder="Enter transmission log..."
                className="clay-input flex-1 font-semibold text-xs py-3"
                id="social-chat-input-field"
              />
              <button
                type="submit"
                className="px-5 clay-purple text-violet-955 border border-white/60 rounded-xl flex items-center justify-center shadow-sm hover:scale-105 transition-all"
                id="social-chat-send-btn"
              >
                <Send className="w-4.5 h-4.5 text-violet-950" />
              </button>
            </form>

          </div>

        ) : (
          
          /* SOCIAL FEED POSTS AND REPLIES */
          <div className="space-y-6 animate-fade-in">
            
            {/* WRITE NEW POST CARD */}
            <div className="p-5 rounded-3xl clay-card border border-white/80 shadow-lg">
              <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-3 flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-pink-500" /> Share Hub Post
              </h3>
              <form onSubmit={handleAddPost} className="space-y-3 text-xs font-semibold">
                <textarea
                  required
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder="Record your achievements, search for arena groups, or share hub logs..."
                  rows={3}
                  className="clay-input w-full font-semibold text-xs"
                  id="social-post-text-field"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 clay-purple text-violet-955 border border-white/60 font-black rounded-2xl shadow-sm transition-all uppercase tracking-widest"
                  id="social-publish-post-btn"
                >
                  PUBLISH DOCK FEED
                </button>
              </form>
            </div>

            {/* FEED LIST */}
            <div className="space-y-6 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
              {posts.map((post) => (
                <div key={post.id} className="p-5 rounded-3xl clay-card border border-white/80 space-y-4 shadow-md bg-white/70">
                  
                  {/* Post details */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center p-[1px] ${
                          post.authorFrame === "cyberpunk" ? "avatar-border-cyberpunk" :
                          post.authorFrame === "matrix" ? "avatar-border-matrix" :
                          post.authorFrame === "fire" ? "avatar-border-fire" :
                          post.authorFrame === "rainbow" ? "avatar-border-rainbow" :
                          "avatar-border-default"
                        }`}>
                          <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.authorAvatar} alt={post.author} className="w-full h-full object-cover" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-850">
                          {post.author}
                        </h4>
                        <span className="text-[9px] text-slate-400 font-bold uppercase mt-0.5 block">
                          {post.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-650 text-xs leading-relaxed font-semibold">
                    {post.content}
                  </p>

                  {/* Likes and operations */}
                  <div className="flex gap-4 border-y border-slate-150 py-2.5 text-[11px] font-bold text-slate-500 tracking-wider">
                    <button
                      onClick={() => {
                        playClick();
                        likePost(post.id);
                      }}
                      className={`flex items-center gap-1.5 transition-colors ${
                        post.liked ? "text-pink-600 font-extrabold animate-bounce" : "hover:text-slate-800"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.liked ? "fill-pink-500 text-pink-500" : ""}`} /> {post.likes} Likes
                    </button>

                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 text-slate-400" /> {post.comments.length} Comments
                    </span>
                  </div>

                  {/* Comments lists */}
                  {post.comments.length > 0 && (
                    <div className="space-y-2 bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl shadow-inner text-[11px] leading-relaxed">
                      {post.comments.map((c, cIdx) => (
                        <div key={cIdx} className="space-y-0.5 border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                          <div className="flex justify-between items-center">
                            <span className="font-extrabold text-cyan-650">{c.author}</span>
                            <span className="text-slate-400 font-bold text-[9px]">{c.timestamp}</span>
                          </div>
                          <p className="text-slate-600 font-semibold">{c.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add comment form */}
                  <div className="flex gap-2 text-xs">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCommentInputs(prev => ({ ...prev, [post.id]: val }));
                      }}
                      placeholder="Input feedback transmission..."
                      className="clay-input flex-1 font-semibold text-xs py-2"
                      id={`social-comment-field-${post.id}`}
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="px-4 clay-card border border-white/80 hover:bg-slate-100 text-slate-600 font-black rounded-xl hover:text-slate-800 transition-all uppercase text-[9px] shadow-sm"
                    >
                      SUBMIT
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
