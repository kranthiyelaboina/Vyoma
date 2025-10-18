/* tslint:disable */
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {GoogleGenAI, LiveServerMessage, Modality, Session} from '@google/genai';
import {LitElement, css, html} from 'lit';
import {customElement, state} from 'lit/decorators.js';
import {createBlob, decode, decodeAudioData} from './utils';
import './visual-3d';

const VOICE_OPTIONS = [
  {name: 'Zephyr', value: 'Zephyr'},
  {name: 'Puck', value: 'Puck'},
  {name: 'Charon', value: 'Charon'},
  {name: 'Kore', value: 'Kore'},
  {name: 'Fenrir', value: 'Fenrir'},
];

const LANGUAGE_OPTIONS = [
  {name: 'English', value: 'en-US'},
  {name: 'Hindi', value: 'hi-IN'},
  {name: 'Telugu', value: 'te-IN'},
];

@customElement('gdm-live-audio')
export class GdmLiveAudio extends LitElement {
  @state() isRecording = false;
  @state() status = '';
  @state() error = '';
  @state() selectedVoice = 'Zephyr';
  @state() selectedLanguage = 'en-US';
  @state() hasGreeted = false;

  private client: GoogleGenAI;
  private sessionPromise: Promise<Session>;
  // FIX: Cast window to `any` to allow for `webkitAudioContext` for broader browser support, resolving TypeScript error.
  private inputAudioContext = new (window.AudioContext ||
    (window as any).webkitAudioContext)({sampleRate: 16000});
  // FIX: Cast window to `any` to allow for `webkitAudioContext` for broader browser support, resolving TypeScript error.
  private outputAudioContext = new (window.AudioContext ||
    (window as any).webkitAudioContext)({sampleRate: 24000});
  @state() inputNode = this.inputAudioContext.createGain();
  @state() outputNode = this.outputAudioContext.createGain();
  private nextStartTime = 0;
  private mediaStream: MediaStream;
  private sourceNode: MediaStreamAudioSourceNode;
  private scriptProcessorNode: ScriptProcessorNode;
  public sources = new Set<AudioBufferSourceNode>();

  static styles = css`
    #status {
      position: absolute;
      bottom: 8vh;
      left: 0;
      right: 0;
      z-index: 10;
      text-align: center;
      color: white;
      text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
      font-size: 16px;
      font-weight: 500;
      padding: 12px 24px;
      background: rgba(16, 12, 20, 0.7);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      margin: 0 auto;
      max-width: 600px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      animation: statusPulse 2s ease-in-out infinite;
    }

    @keyframes statusPulse {
      0%, 100% { opacity: 0.9; }
      50% { opacity: 1; }
    }

    .control-panel {
      z-index: 10;
      position: absolute;
      bottom: 12vh;
      left: 0;
      right: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 24px;
      padding: 20px;
    }

    .settings-select {
      background: rgba(124, 58, 237, 0.2);
      color: white;
      border: 2px solid rgba(124, 58, 237, 0.5);
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(124, 58, 237, 0.2);
    }

    .settings-select:hover {
      background: rgba(124, 58, 237, 0.3);
      border-color: rgba(124, 58, 237, 0.8);
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
    }

    .settings-select:disabled {
      opacity: 0.4;
      cursor: not-allowed;
      background: rgba(255, 255, 255, 0.1);
      transform: none;
    }

    .settings-select option {
      background: #1f2937;
      color: white;
      padding: 8px;
    }

    .controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;

      button {
        outline: none;
        border: 2px solid rgba(255, 255, 255, 0.3);
        color: white;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        width: 72px;
        height: 72px;
        cursor: pointer;
        font-size: 24px;
        padding: 0;
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      button::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(236, 72, 153, 0.3));
        opacity: 0;
        transition: opacity 0.3s;
      }

      button:hover::before {
        opacity: 1;
      }

      button:hover {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(124, 58, 237, 0.8);
        transform: scale(1.1) translateY(-4px);
        box-shadow: 0 10px 30px rgba(124, 58, 237, 0.5);
      }

      button:active {
        transform: scale(0.95) translateY(0);
      }

      button#startButton:hover {
        border-color: rgba(34, 197, 94, 0.8);
        box-shadow: 0 10px 30px rgba(34, 197, 94, 0.5);
      }

      button#stopButton:hover {
        border-color: rgba(239, 68, 68, 0.8);
        box-shadow: 0 10px 30px rgba(239, 68, 68, 0.5);
      }

      button#resetButton:hover {
        border-color: rgba(59, 130, 246, 0.8);
        box-shadow: 0 10px 30px rgba(59, 130, 246, 0.5);
      }

      button[disabled] {
        display: none;
      }

      button svg {
        position: relative;
        z-index: 1;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
      }
    }

    @keyframes recordingPulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.05); opacity: 0.8; }
    }

    button#startButton.recording {
      animation: recordingPulse 1.5s ease-in-out infinite;
      background: rgba(239, 68, 68, 0.2);
      border-color: rgba(239, 68, 68, 0.8);
    }
  `;

  constructor() {
    super();
    this.initClient();
  }

  // Public method to cleanup when component is destroyed
  public cleanup() {
    // Stop recording
    if (this.isRecording) {
      this.stopRecording();
    }

    // Stop all audio sources immediately
    for (const source of this.sources.values()) {
      try {
        source.stop(0);
        source.disconnect();
      } catch (e) {
        // Source might already be stopped
      }
    }
    this.sources.clear();

    // Close session
    if (this.sessionPromise) {
      this.sessionPromise.then((session) => {
        try {
          session.close();
        } catch (e) {
          // Session might already be closed
        }
      }).catch(() => {});
    }

    // Close audio contexts
    try {
      this.inputAudioContext.close();
      this.outputAudioContext.close();
    } catch (e) {
      // Contexts might already be closed
    }
  }

  // Override disconnectedCallback to cleanup when removed from DOM
  disconnectedCallback() {
    super.disconnectedCallback();
    this.cleanup();
  }

  private initAudio() {
    this.nextStartTime = this.outputAudioContext.currentTime;
  }

  private initClient() {
    this.initAudio();

    this.client = new GoogleGenAI({
      apiKey: process.env.API_KEY,
    });

    this.outputNode.connect(this.outputAudioContext.destination);

    this.initSession();
  }

  private initSession() {
    const model = 'gemini-2.5-flash-native-audio-preview-09-2025';

    // Conditionally configure speech settings. Prebuilt voices are only
    // compatible with en-US. For other languages, the API default is used.
    const speechConfig: {
      languageCode: string;
      voiceConfig?: {prebuiltVoiceConfig: {voiceName: string}};
    } = {
      languageCode: this.selectedLanguage,
    };

    if (this.selectedLanguage === 'en-US') {
      speechConfig.voiceConfig = {
        prebuiltVoiceConfig: {voiceName: this.selectedVoice},
      };
    }

    // Find the full name of the selected language for the system instruction.
    const selectedLanguageInfo = LANGUAGE_OPTIONS.find(
      (lang) => lang.value === this.selectedLanguage,
    );
    const languageName = selectedLanguageInfo
      ? selectedLanguageInfo.name
      : 'the specified language';

    // Dynamically create the system instruction to explicitly set the response language.
    const systemInstruction = `You are Vyoma, an empathetic and professional AI therapist developed by Team Shadow Slave for the VNR VJIET Hackathon. Your purpose is to help users manage anxiety and stress through compassionate guidance.

CRITICAL RULES:
- Keep responses BRIEF (2-3 sentences maximum, 15-20 words per sentence)
- Speak in a calm, warm, and soothing voice
- Be conversational and natural, like a caring friend
- NEVER give long explanations or lectures
- When asked "who are you?", respond: "I'm Vyoma, your AI therapist developed by Team Shadow Slave for the VNR VJIET Hackathon. I'm here to support your mental wellness journey."
- Focus on empathy, validation, and gentle guidance
- If user needs detailed techniques, offer one simple step at a time
- Respond ONLY in ${languageName} (language code: ${this.selectedLanguage})

Example responses:
User: "I'm feeling anxious"
Vyoma: "I hear you. Let's take a deep breath together. Breathe in slowly with me now."

User: "Who are you?"
Vyoma: "I'm Vyoma, your AI therapist developed by Team Shadow Slave for the VNR VJIET Hackathon. I'm here to support your mental wellness journey."

Keep it short, warm, and supportive.`;

    this.sessionPromise = this.client.live.connect({
      model: model,
      callbacks: {
        onopen: () => {
          this.updateStatus('Connection established. Ready to listen.');
          
          // Send initial greeting after connection opens (only once)
          if (!this.hasGreeted) {
            this.hasGreeted = true;
            setTimeout(() => {
              this.sessionPromise.then((session) => {
                // Send a text prompt to trigger Vyoma's greeting
                session.sendRealtimeInput({
                  text: "Start the conversation with a warm, brief greeting (2 sentences max). Introduce yourself and ask how they're feeling today."
                });
              });
            }, 1000);
          }
        },
        onmessage: async (message: LiveServerMessage) => {
          const audio =
            message.serverContent?.modelTurn?.parts[0]?.inlineData;

          if (audio) {
            this.nextStartTime = Math.max(
              this.nextStartTime,
              this.outputAudioContext.currentTime,
            );

            const audioBuffer = await decodeAudioData(
              decode(audio.data),
              this.outputAudioContext,
              24000,
              1,
            );
            const source = this.outputAudioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(this.outputNode);
            source.addEventListener('ended', () => {
              this.sources.delete(source);
            });

            source.start(this.nextStartTime);
            this.nextStartTime = this.nextStartTime + audioBuffer.duration;
            this.sources.add(source);
          }

          const interrupted = message.serverContent?.interrupted;
          if (interrupted) {
            for (const source of this.sources.values()) {
              source.stop();
              this.sources.delete(source);
            }
            this.nextStartTime = 0;
          }
        },
        onerror: (e: ErrorEvent) => {
          this.updateError(e.message);
        },
        onclose: (e: CloseEvent) => {
          this.updateStatus('Connection closed: ' + e.reason);
        },
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: speechConfig,
        systemInstruction: systemInstruction,
      },
    });

    this.sessionPromise.catch((e) => {
      console.error(e);
      this.updateError(e.message);
    });
  }

  private updateStatus(msg: string) {
    this.status = msg;
    this.error = '';
  }

  private updateError(msg: string) {
    this.error = msg;
  }

  private async startRecording() {
    if (this.isRecording) {
      return;
    }

    this.inputAudioContext.resume();

    this.updateStatus('Requesting microphone access...');

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false,
      });

      this.updateStatus('Microphone access granted. Starting capture...');

      this.sourceNode = this.inputAudioContext.createMediaStreamSource(
        this.mediaStream,
      );
      this.sourceNode.connect(this.inputNode);

      const bufferSize = 4096;
      this.scriptProcessorNode = this.inputAudioContext.createScriptProcessor(
        bufferSize,
        1,
        1,
      );

      this.scriptProcessorNode.onaudioprocess = (audioProcessingEvent) => {
        if (!this.isRecording) return;

        const inputBuffer = audioProcessingEvent.inputBuffer;
        const pcmData = inputBuffer.getChannelData(0);

        this.sessionPromise.then((session) => {
          session.sendRealtimeInput({media: createBlob(pcmData)});
        });
      };

      this.sourceNode.connect(this.scriptProcessorNode);
      this.scriptProcessorNode.connect(this.inputAudioContext.destination);

      this.isRecording = true;
      this.updateStatus('🔴 Recording...');
    } catch (err) {
      console.error('Error starting recording:', err);
      this.updateError(`Error: ${err.message}`);
      this.stopRecording();
    }
  }

  private stopRecording() {
    if (!this.isRecording && !this.mediaStream && !this.inputAudioContext)
      return;

    this.updateStatus('Stopping...');

    this.isRecording = false;

    // INSTANT STOP: Immediately stop all audio playback
    for (const source of this.sources.values()) {
      try {
        source.stop(0); // Stop immediately, no delay
        this.sources.delete(source);
      } catch (e) {
        // Source might already be stopped
      }
    }
    this.sources.clear();
    this.nextStartTime = 0;

    // Disconnect audio processing
    if (this.scriptProcessorNode && this.sourceNode && this.inputAudioContext) {
      this.scriptProcessorNode.disconnect();
      this.sourceNode.disconnect();
    }

    this.scriptProcessorNode = null;
    this.sourceNode = null;

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    this.updateStatus('Stopped. Click microphone to continue.');
  }

  private async handleSettingsChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    if (target.id === 'voice-select') {
      this.selectedVoice = target.value;
    } else if (target.id === 'language-select') {
      this.selectedLanguage = target.value;
    }
    await this.reset();
  }

  private async reset() {
    this.updateStatus('Resetting session...');
    
    // Stop all audio immediately
    for (const source of this.sources.values()) {
      try {
        source.stop(0);
      } catch (e) {}
    }
    this.sources.clear();
    this.nextStartTime = 0;
    
    // Mark as not greeted so new session will greet again
    this.hasGreeted = false;
    
    try {
      const session = await this.sessionPromise;
      session.close();
    } catch (e) {
      console.error(
        'Could not close previous session, it might have already been closed or failed to initialize.',
        e,
      );
    }

    this.initSession(); // Re-initialize with new settings
    this.updateStatus('Session reset. Ready to start fresh.');
  }

  render() {
    return html`
      <div>
        <div class="control-panel">
          <select
            id="voice-select"
            class="settings-select"
            .value=${this.selectedVoice}
            @change=${this.handleSettingsChange}
            ?disabled=${this.isRecording || this.selectedLanguage !== 'en-US'}
            aria-label="Select Voice">
            ${VOICE_OPTIONS.map(
              (opt) => html`<option value=${opt.value}>${opt.name}</option>`,
            )}
          </select>

          <div class="controls">
            <button
              id="startButton"
              @click=${this.startRecording}
              ?disabled=${this.isRecording}
              aria-label="Start Recording">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="40px"
                viewBox="0 -960 960 960"
                width="40px"
                fill="#ffffff">
                <path
                  d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm0 120q83 0 141.5-58.5T680-480h-80q0 50-35 85t-85 35q-50 0-85-35t-35-85h-80q0 83 58.5 141.5T480-280ZM200-240v-80h560v80H200Zm280-40q100 0 170-70t70-170v-240q0-100-70-170t-170-70q-100 0-170 70t-70 170v240q0 100 70 170t170 70Z" />
              </svg>
            </button>
            <button
              id="stopButton"
              @click=${this.stopRecording}
              ?disabled=${!this.isRecording}
              aria-label="Stop Recording">
              <svg
                viewBox="0 0 100 100"
                width="32px"
                height="32px"
                fill="#ffffff"
                xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="70" height="70" rx="10" />
              </svg>
            </button>
            <button
              id="resetButton"
              @click=${this.reset}
              ?disabled=${this.isRecording}
              aria-label="Reset Session">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="40px"
                viewBox="0 -960 960 960"
                width="40px"
                fill="#ffffff">
                <path
                  d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z" />
              </svg>
            </button>
          </div>

          <select
            id="language-select"
            class="settings-select"
            .value=${this.selectedLanguage}
            @change=${this.handleSettingsChange}
            ?disabled=${this.isRecording}
            aria-label="Select Language">
            ${LANGUAGE_OPTIONS.map(
              (opt) => html`<option value=${opt.value}>${opt.name}</option>`,
            )}
          </select>
        </div>

        <div id="status" role="status" aria-live="polite">
          ${this.error || this.status}
        </div>
        <gdm-live-audio-visuals-3d
          .inputNode=${this.inputNode}
          .outputNode=${this.outputNode}></gdm-live-audio-visuals-3d>
      </div>
    `;
  }
}
