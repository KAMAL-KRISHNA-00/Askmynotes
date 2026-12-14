// mic-processor.js - runs in the browser's audio thread
// It hands every small piece of microphone sound to our page.
/* global AudioWorkletProcessor, registerProcessor */
class MicProcessor extends AudioWorkletProcessor {
  process(inputs) {git
    const samples = inputs[0][0];
    if (samples) this.port.postMessage(samples.slice(0));
    return true;
  }
}

registerProcessor("mic-processor", MicProcessor);
