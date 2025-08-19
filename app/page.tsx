"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { Play, Pause, Square, RotateCcw, Clock, Plus, Minus, Film } from "lucide-react"

interface TimecodeState {
  hours: number
  minutes: number
  seconds: number
  frames: number
}

export default function TimecodeGenerator() {
  const [isRunning, setIsRunning] = useState(false)
  const [frameRate, setFrameRate] = useState(25)
  const [timecode, setTimecode] = useState<TimecodeState>({ hours: 0, minutes: 0, seconds: 0, frames: 0 })
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const frameIntervalMs = 1000 / frameRate

  // Calculer le timecode depuis le nombre total de frames
  const framesToTimecode = useCallback((totalFrames: number): TimecodeState => {
    const hours = Math.floor(totalFrames / (frameRate * 3600))
    const minutes = Math.floor((totalFrames % (frameRate * 3600)) / (frameRate * 60))
    const seconds = Math.floor((totalFrames % (frameRate * 60)) / frameRate)
    const frames = totalFrames % frameRate
    
    return { hours, minutes, seconds, frames }
  }, [frameRate])

  // Calculer le nombre total de frames depuis le timecode
  const timecodeToFrames = useCallback((tc: TimecodeState): number => {
    return tc.hours * frameRate * 3600 + tc.minutes * frameRate * 60 + tc.seconds * frameRate + tc.frames
  }, [frameRate])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimecode(prev => {
          const totalFrames = timecodeToFrames(prev) + 1
          return framesToTimecode(totalFrames)
        })
      }, frameIntervalMs)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, frameIntervalMs, framesToTimecode, timecodeToFrames])

  const formatTimecode = (tc: TimecodeState): string => {
    return `${tc.hours.toString().padStart(2, "0")}:${tc.minutes.toString().padStart(2, "0")}:${tc.seconds.toString().padStart(2, "0")}:${tc.frames.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimecode({ hours: 0, minutes: 0, seconds: 0, frames: 0 })
  }

  const adjustTimecode = (field: keyof TimecodeState, increment: boolean) => {
    setTimecode(prev => {
      const totalFrames = timecodeToFrames(prev)
      let newFrames = totalFrames
      
      switch (field) {
        case 'frames':
          newFrames += increment ? 1 : -1
          break
        case 'seconds':
          newFrames += increment ? frameRate : -frameRate
          break
        case 'minutes':
          newFrames += increment ? frameRate * 60 : -frameRate * 60
          break
        case 'hours':
          newFrames += increment ? frameRate * 3600 : -frameRate * 3600
          break
      }
      
      newFrames = Math.max(0, newFrames) // Éviter les valeurs négatives
      return framesToTimecode(newFrames)
    })
  }

  const handleTimecodeInputChange = (field: keyof TimecodeState, value: string) => {
    const numValue = Number.parseInt(value) || 0
    let maxValue = 99
    
    switch (field) {
      case 'minutes':
      case 'seconds':
        maxValue = 59
        break
      case 'frames':
        maxValue = frameRate - 1
        break
    }
    
    const clampedValue = Math.max(0, Math.min(numValue, maxValue))
    
    setTimecode(prev => ({
      ...prev,
      [field]: clampedValue
    }))
  }

  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 relative">
          <div className="absolute top-0 right-0">
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Film className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Générateur de Timecode Professionnel</h1>
          </div>
          <p className="text-muted-foreground">Contrôle précis au frame près • HH:MM:SS:FF</p>
        </div>

        {/* Main Timecode Display */}
        <Card className="border-2 shadow-lg dark:shadow-xl">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="text-7xl font-mono font-bold text-primary mb-6 tracking-widest bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                {formatTimecode(timecode)}
              </div>
              <div className="flex justify-center gap-3 mb-4">
                {!isRunning ? (
                  <Button onClick={handleStart} size="lg" className="gap-2">
                    <Play className="h-5 w-5" />
                    Démarrer
                  </Button>
                ) : (
                  <Button onClick={handlePause} size="lg" variant="secondary" className="gap-2">
                    <Pause className="h-5 w-5" />
                    Pause
                  </Button>
                )}
                <Button onClick={handleStop} size="lg" variant="outline" className="gap-2">
                  <Square className="h-5 w-5" />
                  Stop
                </Button>
                <Button onClick={handleReset} size="lg" variant="outline" className="gap-2">
                  <RotateCcw className="h-5 w-5" />
                  Reset
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                Total frames: {timecodeToFrames(timecode).toLocaleString()} • Durée: {(timecodeToFrames(timecode) / frameRate).toFixed(2)}s
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timecode Controls */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Manual Timecode Input */}
          <Card className="shadow-md dark:shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Contrôle Manuel du Timecode
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 gap-3">
                {/* Heures */}
                <div className="space-y-2">
                  <Label className="text-xs text-center block">Heures</Label>
                  <div className="flex flex-col gap-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('hours', true)}
                      className="h-8"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Input
                      type="number"
                      min="0"
                      max="99"
                      value={timecode.hours}
                      onChange={(e) => handleTimecodeInputChange('hours', e.target.value)}
                      className="text-center font-mono text-lg h-12"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('hours', false)}
                      className="h-8"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Minutes */}
                <div className="space-y-2">
                  <Label className="text-xs text-center block">Minutes</Label>
                  <div className="flex flex-col gap-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('minutes', true)}
                      className="h-8"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Input
                      type="number"
                      min="0"
                      max="59"
                      value={timecode.minutes}
                      onChange={(e) => handleTimecodeInputChange('minutes', e.target.value)}
                      className="text-center font-mono text-lg h-12"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('minutes', false)}
                      className="h-8"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Secondes */}
                <div className="space-y-2">
                  <Label className="text-xs text-center block">Secondes</Label>
                  <div className="flex flex-col gap-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('seconds', true)}
                      className="h-8"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Input
                      type="number"
                      min="0"
                      max="59"
                      value={timecode.seconds}
                      onChange={(e) => handleTimecodeInputChange('seconds', e.target.value)}
                      className="text-center font-mono text-lg h-12"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('seconds', false)}
                      className="h-8"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Frames */}
                <div className="space-y-2">
                  <Label className="text-xs text-center block">Frames</Label>
                  <div className="flex flex-col gap-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('frames', true)}
                      className="h-8"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Input
                      type="number"
                      min="0"
                      max={frameRate - 1}
                      value={timecode.frames}
                      onChange={(e) => handleTimecodeInputChange('frames', e.target.value)}
                      className="text-center font-mono text-lg h-12 bg-primary/10"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => adjustTimecode('frames', false)}
                      className="h-8"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="text-xs text-center text-muted-foreground mt-4">
                Utilisez les boutons +/- ou tapez directement les valeurs
              </div>
            </CardContent>
          </Card>

          {/* Frame Rate Settings */}
          <Card className="shadow-md dark:shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Film className="h-5 w-5" />
                Configuration Frame Rate
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="framerate">Fréquence d'images (fps)</Label>
                <Select 
                  value={frameRate.toString()} 
                  onValueChange={(value) => {
                    const newFrameRate = Number.parseInt(value)
                    setFrameRate(newFrameRate)
                    // Réinitialiser si les frames actuelles dépassent la nouvelle limite
                    if (timecode.frames >= newFrameRate) {
                      setTimecode(prev => ({ ...prev, frames: 0 }))
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24">24 fps (Cinéma)</SelectItem>
                    <SelectItem value="25">25 fps (PAL)</SelectItem>
                    <SelectItem value="30">30 fps (NTSC)</SelectItem>
                    <SelectItem value="50">50 fps (PAL 50p)</SelectItem>
                    <SelectItem value="60">60 fps (NTSC 60p)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Durée d'une frame:</span>
                  <span className="font-mono">{(1000/frameRate).toFixed(2)} ms</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Frames par seconde:</span>
                  <span className="font-mono">{frameRate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Frames max:</span>
                  <span className="font-mono">0 - {frameRate - 1}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Info */}
        <Card className="shadow-md dark:shadow-lg border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                <span>Statut: {isRunning ? "En cours" : "Arrêté"}</span>
              </div>
              <span>Frame Rate: {frameRate} fps</span>
              <span>Format: HH:MM:SS:FF</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
