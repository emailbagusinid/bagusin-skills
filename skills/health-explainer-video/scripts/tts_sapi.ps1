param([string]$Voice,[int]$Rate,[string]$Text,[string]$Out)
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice($Voice); $s.Rate=$Rate
$s.SetOutputToWaveFile($Out); $s.Speak($Text); $s.Dispose()
